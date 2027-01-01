import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'

import axe from 'axe-core'
import { chromium } from 'playwright'
import { preview } from 'vite'

const server = await preview({
  configFile: false,
  build: { outDir: 'storybook-static' },
  preview: { host: '127.0.0.1', port: 0 },
})

const browser = await chromium.launch({ channel: 'chromium' })

const base = server.resolvedUrls.local[0]

await mkdir('review', { recursive: true })

function parseDeclarations(source) {
  return Object.fromEntries(
    [...source.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(match => {
      return [match[1], match[2].trim()]
    }),
  )
}

function parseColor(value) {
  const hexMatch = value.match(/^#([\da-f]{6})$/i)

  if (hexMatch) {
    return {
      channels: [0, 2, 4].map(index => {
        return Number.parseInt(hexMatch[1].slice(index, index + 2), 16)
      }),
      alpha: 1,
    }
  }

  const rgbMatch = value.match(
    /^rgb\(\s*(\d+)\s+(\d+)\s+(\d+)\s*\/\s*([\d.]+)%\s*\)$/,
  )

  assert.ok(rgbMatch, `Unsupported color token value: ${value}`)

  return {
    channels: rgbMatch.slice(1, 4).map(Number),
    alpha: Number(rgbMatch[4]) / 100,
  }
}

function resolveColor(name, declarations, seen = new Set()) {
  assert.ok(!seen.has(name), `Circular color token reference: ${name}`)
  seen.add(name)

  const value = declarations[name]

  assert.ok(value, `Missing color token: ${name}`)

  const referenceMatch = value.match(/^var\((--[\w-]+)\)$/)

  if (referenceMatch) {
    return resolveColor(referenceMatch[1], declarations, seen)
  }

  return parseColor(value)
}

function composite(foreground, background) {
  return {
    channels: foreground.channels.map((channel, index) => {
      return Math.round(
        channel * foreground.alpha +
          background.channels[index] * (1 - foreground.alpha),
      )
    }),
    alpha: 1,
  }
}

function luminance(color) {
  const [red, green, blue] = color.channels.map(channel => {
    const normalized = channel / 255

    if (normalized <= 0.04045) {
      return normalized / 12.92
    }

    return ((normalized + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

function contrast(foreground, background) {
  const foregroundLuminance = luminance(foreground)
  const backgroundLuminance = luminance(background)
  const lighter = Math.max(foregroundLuminance, backgroundLuminance)
  const darker = Math.min(foregroundLuminance, backgroundLuminance)

  return (lighter + 0.05) / (darker + 0.05)
}

async function verifyColorContrast() {
  const [primitives, semantics] = await Promise.all([
    readFile('src/styles/primitives.css', 'utf8'),
    readFile('src/styles/semantics.css', 'utf8'),
  ])
  const primitiveDeclarations = parseDeclarations(primitives)
  const lightBlock = semantics.match(/^:root\s*\{([\s\S]*?)^\}/m)?.[1]
  const darkBlock = semantics.match(
    /^:root\[data-theme='dark'\]\s*\{([\s\S]*?)^\}/m,
  )?.[1]

  assert.ok(lightBlock, 'Missing light semantic color declarations')
  assert.ok(darkBlock, 'Missing dark semantic color declarations')

  const lightDeclarations = {
    ...primitiveDeclarations,
    ...parseDeclarations(lightBlock),
  }
  const darkDeclarations = {
    ...lightDeclarations,
    ...parseDeclarations(darkBlock),
  }
  const surfaceNames = [
    'surface-canvas',
    'surface-primary',
    'surface-secondary',
    'surface-tertiary',
    'surface-elevated',
    'surface-overlay',
  ]
  const measuredText = []
  const measuredNonText = []

  function resolve(theme, role) {
    const declarations =
      theme === 'light' ? lightDeclarations : darkDeclarations

    return resolveColor(`--${role}`, declarations)
  }

  assert.deepEqual(resolve('light', 'accent-primary'), {
    channels: [0, 0, 0],
    alpha: 1,
  })
  assert.deepEqual(resolve('dark', 'accent-primary'), {
    channels: [255, 255, 255],
    alpha: 1,
  })

  function check(theme, foreground, background, minimum, kind) {
    const ratio = contrast(foreground, background)

    assert.ok(
      ratio >= minimum,
      `${theme} contrast ${ratio.toFixed(2)}:1 is below ${minimum}:1`,
    )

    const results = kind === 'text' ? measuredText : measuredNonText
    results.push(ratio)
  }

  for (const theme of ['light', 'dark']) {
    for (const textRole of [
      'text-primary',
      'text-secondary',
      'text-tertiary',
      'text-placeholder',
      'text-disabled',
      'text-link',
      'text-link-hover',
    ]) {
      for (const surfaceName of surfaceNames) {
        check(
          theme,
          resolve(theme, textRole),
          resolve(theme, surfaceName),
          4.5,
          'text',
        )
      }
    }

    check(
      theme,
      resolve(theme, 'text-inverse'),
      resolve(theme, 'surface-inverse'),
      4.5,
      'text',
    )

    for (const actionState of [
      'accent-primary',
      'accent-hover',
      'accent-pressed',
    ]) {
      check(
        theme,
        resolve(theme, 'text-on-accent'),
        resolve(theme, actionState),
        4.5,
        'text',
      )
    }

    check(
      theme,
      resolve(theme, 'accent-subtle-text'),
      resolve(theme, 'accent-subtle'),
      4.5,
      'text',
    )
    check(
      theme,
      resolve(theme, 'accent-subtle-text'),
      resolve(theme, 'accent-subtle-hover'),
      4.5,
      'text',
    )
    check(
      theme,
      resolve(theme, 'interactive-selected-text'),
      resolve(theme, 'interactive-selected'),
      4.5,
      'text',
    )
    check(
      theme,
      resolve(theme, 'interactive-disabled-text'),
      resolve(theme, 'interactive-disabled'),
      4.5,
      'text',
    )
    check(
      theme,
      resolve(theme, 'interactive-disabled-border'),
      resolve(theme, 'interactive-disabled'),
      3,
      'non-text',
    )

    for (const status of ['success', 'warning', 'error', 'info']) {
      check(
        theme,
        resolve(theme, `status-${status}-foreground`),
        resolve(theme, `status-${status}-background`),
        4.5,
        'text',
      )
      check(
        theme,
        resolve(theme, `status-${status}-border`),
        resolve(theme, `status-${status}-background`),
        3,
        'non-text',
      )
    }

    for (const surfaceName of surfaceNames) {
      check(
        theme,
        resolve(theme, 'border-default'),
        resolve(theme, surfaceName),
        3,
        'non-text',
      )
      check(
        theme,
        resolve(theme, 'border-strong'),
        resolve(theme, surfaceName),
        3,
        'non-text',
      )
      check(
        theme,
        resolve(theme, 'focus-ring'),
        resolve(theme, surfaceName),
        3,
        'non-text',
      )
    }
  }

  const extremes = {
    black: { channels: [0, 0, 0], alpha: 1 },
    white: { channels: [255, 255, 255], alpha: 1 },
  }

  for (const theme of ['light', 'dark']) {
    const backdrop = theme === 'light' ? extremes.black : extremes.white

    for (const glassRole of ['surface-glass', 'surface-glass-elevated']) {
      const renderedGlass = composite(resolve(theme, glassRole), backdrop)

      check(theme, resolve(theme, 'text-primary'), renderedGlass, 4.5, 'text')
      check(theme, resolve(theme, 'focus-ring'), renderedGlass, 3, 'non-text')
    }
  }

  return {
    minimumText: Math.min(...measuredText),
    minimumNonText: Math.min(...measuredNonText),
    pairCount: measuredText.length + measuredNonText.length,
  }
}

async function audit(page) {
  const issues = await page.evaluate(async () => {
    return (
      await window.axe.run(document.querySelector('#storybook-root'))
    ).violations.map(issue => {
      return [
        issue.id,
        issue.nodes.map(node => {
          return node.target
        }),
      ]
    })
  })

  assert.deepEqual(issues, [], page.url() + ' ' + JSON.stringify(issues))
}

try {
  const contrastResults = await verifyColorContrast()

  assert.ok(contrastResults.minimumText >= 4.5)
  assert.ok(contrastResults.minimumNonText >= 3)
  const page = await browser.newPage({
    viewport: { width: 390, height: 720 },
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  const errors = []

  page.setDefaultTimeout(5000)
  page.on('pageerror', error => {
    errors.push(error)
  })
  await page.route('https://**', route => {
    return route.abort()
  })

  await page.route('**/*.woff2', route => {
    return route.abort()
  })

  for (const locale of ['en', 'fa']) {
    await page.goto(
      base +
        `iframe.html?viewMode=story&id=tokens--typography&globals=language:${locale}`,
    )

    const sample = page.locator('main')
    await sample.waitFor()
    assert.equal(
      await sample.locator('h1').innerText(),
      locale === 'fa' ? 'تایپوگرافی' : 'Typography',
    )
    assert.deepEqual(
      await sample.evaluate(async element => {
        await document.fonts.ready

        return Array.from(element.children, child => {
          const style = getComputedStyle(child)

          return [
            style.fontSize,
            style.lineHeight,
            child.scrollWidth <= child.clientWidth,
          ]
        })
      }),
      [
        ['28px', '42px', true],
        ['22px', '36px', true],
        ['16px', '28px', true],
        ['15px', '30px', true],
        ['13.5px', '24px', true],
        ['12px', '20px', true],
      ],
    )
  }

  await page.unroute('**/*.woff2')

  for (const language of ['en', 'fa']) {
    for (const theme of ['light', 'dark']) {
      await page.goto(
        base +
          `iframe.html?viewMode=story&id=tokens--color-palette&globals=language:${language};theme:${theme}`,
      )

      const tiles = page.locator('.tiles button')
      const paletteButton = tiles.first()

      await paletteButton.waitFor()
      await page.addScriptTag({ content: axe.source })
      assert.equal(
        await page.locator('html').getAttribute('dir'),
        language === 'fa' ? 'rtl' : 'ltr',
      )
      assert.equal(await page.locator('html').getAttribute('data-theme'), theme)
      assert.equal(
        await page.locator('html').evaluate(element => {
          return getComputedStyle(element).fontFamily
        }),
        language === 'fa'
          ? 'Estedad, "Nunito Sans", Tahoma, sans-serif'
          : '"Nunito Sans", Estedad, system-ui, sans-serif',
      )
      const loadedFonts = await page.evaluate(async () => {
        const [latin, persian] = await Promise.all([
          document.fonts.load('400 16px "Nunito Sans"', 'Dook'),
          document.fonts.load('400 16px "Estedad"', 'رنگ'),
        ])

        return [latin.length, persian.length]
      })

      assert.ok(
        loadedFonts.every(count => {
          return count > 0
        }),
      )
      assert.equal(await tiles.count(), 43)
      await audit(page)
      await page.screenshot({
        path: `review/colors-${language}-${theme}.png`,
        fullPage: true,
      })

      await page.getByRole('searchbox').fill('neutral')
      assert.equal(await tiles.count(), 15)
      await page.getByRole('searchbox').clear()
      await page.locator('.tools button').last().click()
      assert.equal(await tiles.count(), 48)
      await tiles.first().click()
      await page
        .getByRole('status')
        .getByText(/--surface-canvas/)
        .waitFor()
      assert.equal(
        await page.evaluate(() => {
          return navigator.clipboard.readText()
        }),
        '--surface-canvas',
      )

      await page.goto(
        base +
          `iframe.html?viewMode=story&id=tokens--radius-elevation&globals=language:${language};theme:${theme}`,
      )
      await page.locator('.shadow-dialog').waitFor()
      const samples = await page
        .locator('main [class*="rounded-"]')
        .evaluateAll(elements => {
          return elements.map(element => {
            const style = getComputedStyle(element)
            return { radius: style.borderRadius, shadow: style.boxShadow }
          })
        })
      assert.deepEqual(
        samples.map(sample => {
          return sample.radius
        }),
        ['12px', '8px', '999px', '12px', '16px'],
      )
      assert.match(
        samples[0].shadow,
        theme === 'light'
          ? /7px 25px.*1px 4px/
          : /^((rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)(, )?)+$/,
      )
      assert.match(
        samples[3].shadow,
        theme === 'light' ? /7px 25px.*1px 4px/ : /9px 28px/,
      )
      assert.match(samples[4].shadow, /18px 56px/)
      await page.screenshot({
        path: `review/radius-${language}-${theme}.png`,
        fullPage: true,
      })

      await page.goto(
        base +
          `iframe.html?viewMode=story&id=tokens--materials&globals=language:${language};theme:${theme}`,
      )
      const glass = page.locator('.material-glass, .material-glass-elevated')
      await glass.first().waitFor()
      await page.addScriptTag({ content: axe.source })
      await audit(page)
      await page.screenshot({
        path: `review/materials-${language}-${theme}.png`,
        fullPage: true,
      })

      async function readGlass() {
        return glass.evaluateAll(elements => {
          return elements.map(element => {
            const style = getComputedStyle(element)
            return [style.backgroundColor, style.backdropFilter]
          })
        })
      }

      const opaque = await page
        .locator('.material-solid, .material-elevated')
        .evaluateAll(elements => {
          return elements.map(element => {
            return [getComputedStyle(element).backgroundColor, 'none']
          })
        })
      const normal = await readGlass()
      assert.deepEqual(normal.slice(2), opaque)
      assert.deepEqual(normal[0], [
        theme === 'light'
          ? 'rgba(255, 255, 255, 0.84)'
          : 'rgba(23, 27, 32, 0.88)',
        'blur(20px)',
      ])
      assert.deepEqual(normal[1], [
        theme === 'light'
          ? 'rgba(255, 255, 255, 0.96)'
          : 'rgba(42, 48, 56, 0.96)',
        'blur(20px)',
      ])

      const session = await page.context().newCDPSession(page)
      await session.send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
      })
      assert.deepEqual(await readGlass(), [...opaque, ...opaque])
      await session.send('Emulation.setEmulatedMedia', { features: [] })
      await session.detach()
      await page.emulateMedia({ forcedColors: 'active' })
      const canvas = await page.locator('.material-scrim').evaluate(element => {
        return getComputedStyle(element).backgroundColor
      })
      assert.match(canvas, /^rgb\(/)
      assert.deepEqual(await readGlass(), Array(4).fill([canvas, 'none']))
      await page.emulateMedia({ forcedColors: 'none' })
      await glass.first().evaluate(element => {
        element.append(document.querySelector('.material-glass-elevated'))
      })
      assert.deepEqual((await readGlass())[1], opaque[1])
      const separatorStory =
        base +
        `iframe.html?viewMode=story&id=components-separator--separator&globals=language:${language};theme:${theme}`
      for (const vertical of [false, true]) {
        for (const decorative of [false, true]) {
          const orientation = vertical ? 'vertical' : 'horizontal'
          await page.goto(
            separatorStory +
              `&args=orientation:${orientation};decorative:${decorative}`,
          )
          const rule = page.locator('[data-separator-root]')
          await rule.waitFor()
          await page.addScriptTag({ content: axe.source })
          await audit(page)
          assert.equal(
            await page.getByRole('separator').count(),
            decorative ? 0 : 1,
          )
          assert.equal(
            await rule.getAttribute('aria-hidden'),
            decorative ? 'true' : null,
          )
          assert.equal(await rule.getAttribute('aria-orientation'), orientation)
          assert.deepEqual(
            await rule.evaluate(element => {
              const style = getComputedStyle(element)
              return [
                element.tabIndex,
                style.direction,
                element.offsetWidth,
                element.offsetHeight,
              ]
            }),
            [
              -1,
              language === 'fa' ? 'rtl' : 'ltr',
              vertical ? 1 : 288,
              vertical ? 24 : 1,
            ],
          )
          if (!decorative) {
            await page.screenshot({
              path: `review/separator-${orientation}-${language}-${theme}.png`,
            })
          }
        }
      }

      const surfaceStory =
        base +
        `iframe.html?viewMode=story&id=components-surface--surface&globals=language:${language};theme:${theme}`
      await page.goto(surfaceStory)
      const surface = page.locator('#storybook-root .material-solid')
      await surface.waitFor()
      await page.addScriptTag({ content: axe.source })
      await audit(page)
      assert.equal(
        await surface.locator('h2').textContent(),
        language === 'fa' ? 'فضای کاری طراحی' : 'Design workspace',
      )
      assert.deepEqual(
        await surface.evaluate(element => {
          const style = getComputedStyle(element)

          return [
            element.tagName,
            element.getAttribute('role'),
            element.tabIndex,
            style.direction,
            style.textAlign,
            style.borderRadius,
            style.padding,
            style.backgroundColor,
            getComputedStyle(element.querySelector('bdi')).direction,
          ]
        }),
        [
          'DIV',
          null,
          -1,
          language === 'fa' ? 'rtl' : 'ltr',
          'start',
          '12px',
          '16px',
          opaque[0][0],
          'ltr',
        ],
      )
      await page.screenshot({ path: `review/surface-${language}-${theme}.png` })

      await page.goto(
        surfaceStory +
          '&args=material:glass;radius:control;title:' +
          'W'.repeat(90),
      )
      await glass.waitFor()
      assert.deepEqual(await readGlass(), [opaque[0]])
      assert.equal(
        await glass.evaluate(element => {
          return (
            getComputedStyle(element).borderRadius === '8px' &&
            element.scrollWidth <= element.clientWidth
          )
        }),
        true,
      )

      await page.goto(
        surfaceStory +
          '&args=material:glass-elevated;controlledBackdrop:true;radius:dialog',
      )
      await glass.waitFor()
      assert.deepEqual(await readGlass(), [normal[1]])
      await page.emulateMedia({ forcedColors: 'active' })
      assert.deepEqual(await readGlass(), [[canvas, 'none']])
      await page.emulateMedia({ forcedColors: 'none' })
    }
  }

  for (const language of ['en', 'fa']) {
    await page.goto(
      base +
        `iframe.html?viewMode=story&id=tokens--spacing&globals=language:${language}`,
    )
    const card = page.getByRole('main')
    await card.getByRole('button').first().waitFor()
    const metrics = await card.evaluate(element => {
      const buttons = Array.from(element.querySelectorAll('button'))
      const [first, second, third] = buttons.map(button => {
        return button.getBoundingClientRect()
      })
      const x = first.left + first.width / 2
      const y = first.top + first.height / 2
      return {
        padding: getComputedStyle(element).padding,
        heights: buttons.map(button => {
          return button.offsetHeight
        }),
        horizontal: Math.abs(first.left - second.left) - first.width,
        vertical: third.top - (y + 22),
        edges: [-21, 21].every(offset => {
          return document.elementFromPoint(x, y + offset) === buttons[0]
        }),
        clear: Array.from({ length: 8 }, (_, i) => {
          return document
            .elementFromPoint(x, Math.round(y) + 22 + i)
            ?.closest('button')
        }).every(hit => {
          return !hit
        }),
      }
    })
    assert.deepEqual(metrics, {
      padding: '16px',
      heights: [40, 40, 44, 44, 52, 52],
      horizontal: 8,
      vertical: 8,
      edges: true,
      clear: true,
    })
  }

  for (const language of ['en', 'fa']) {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.goto(
      base +
        'iframe.html?viewMode=story&id=tokens--motion&globals=language:' +
        language,
    )
    const track = page.getByRole('group')
    const choices = track.getByRole('button')
    const indicator = track.locator('span')
    await choices.first().waitFor()

    async function checkPosition(index) {
      const expected = await choices.nth(index).boundingBox()
      const actual = await indicator.boundingBox()

      assert.ok(Math.abs(expected.x - actual.x) < 1)
      assert.ok(Math.abs(expected.width - actual.width) < 1)
    }

    async function hasMotion() {
      return indicator.evaluate(element => {
        return element.getAnimations().length > 0
      })
    }

    await page.waitForFunction(() => {
      return document.querySelector('[role=group] span')?.offsetWidth > 0
    })
    // Font swaps can resize the labels before the observer positions the indicator.
    await page.evaluate(async () => {
      await document.fonts.ready
      await new Promise(resolve => {
        requestAnimationFrame(() => {
          requestAnimationFrame(resolve)
        })
      })
    })
    await checkPosition(0)

    const viewport = page.viewportSize()

    await choices.last().click()
    await page.setViewportSize({
      width: viewport.width + 10,
      height: viewport.height,
    })
    await page.evaluate(async () => {
      await new Promise(resolve => {
        requestAnimationFrame(() => {
          requestAnimationFrame(resolve)
        })
      })
    })
    await checkPosition(2)
    await page.setViewportSize(viewport)
    await choices.first().click()

    for (const source of ['system', 'saved']) {
      await choices.last().click()
      assert.ok(await hasMotion())
      await choices.nth(1).click()
      if (source === 'system') {
        await page.emulateMedia({ reducedMotion: 'reduce' })
      } else {
        await page.evaluate(() => {
          document.documentElement.dataset.motion = 'reduce'
        })
      }

      assert.equal(await hasMotion(), false)
      await checkPosition(1)
      assert.equal(await choices.nth(1).getAttribute('aria-pressed'), 'true')
      await choices.first().click()
      await checkPosition(0)
      await page.emulateMedia({ reducedMotion: 'no-preference' })
    }

    await page.emulateMedia({ reducedMotion: 'reduce' })
    await choices.last().click()
    await checkPosition(2)
    assert.equal(await hasMotion(), false)
  }

  await page.emulateMedia({ reducedMotion: 'no-preference' })

  async function checkFocus(target) {
    await target.waitFor()
    assert.deepEqual(
      await target.evaluate(element => {
        const style = getComputedStyle(element)
        return [
          element.matches(':focus-visible'),
          style.outlineStyle,
          style.outlineWidth,
          style.outlineOffset,
        ]
      }),
      [true, 'solid', '2px', '2px'],
    )
  }

  for (const language of ['en', 'fa']) {
    for (const theme of ['light', 'dark']) {
      const focusStory =
        base +
        `iframe.html?viewMode=story&id=tokens--focus&globals=language:${language};theme:${theme}`
      await page.goto(focusStory)
      const numbering = page.getByRole('checkbox')
      const actions = page.locator('li button')
      const first = actions.first()
      const cancel = page.getByRole('button', {
        name: language === 'fa' ? 'انصراف' : 'Cancel',
      })
      await numbering.waitFor()
      await page.addScriptTag({ content: axe.source })
      await audit(page)
      await page.keyboard.press('Tab')
      await checkFocus(numbering)
      await page.keyboard.press('Space')
      assert.equal(await numbering.getAttribute('aria-checked'), 'true')
      await page.keyboard.press('Tab')
      await checkFocus(first)
      await page.keyboard.press('Shift+Tab')
      await checkFocus(numbering)
      await page.keyboard.press('Tab')
      await page.keyboard.press('Enter')
      await checkFocus(cancel)
      await audit(page)
      await page.screenshot({
        animations: 'disabled',
        path: `review/focus-${language}-${theme}.png`,
      })
      await page.keyboard.press('Escape')
      await checkFocus(first)
      await page.emulateMedia({ forcedColors: 'active' })
      await checkFocus(first)
      await page.keyboard.press('Shift+Tab')
      await checkFocus(numbering)
      await page.keyboard.press('Tab')
      await page.emulateMedia({ forcedColors: 'none' })
      const middle = actions.nth(1)
      const lastName = await actions.last().getAttribute('aria-label')
      await page.keyboard.press('Tab')
      await checkFocus(middle)
      for (const target of [middle, first, page.getByRole('heading')]) {
        await page.keyboard.press('Enter')
        await checkFocus(cancel)
        await page.keyboard.press('Tab')
        await page.keyboard.press('Space')
        await checkFocus(target)
        assert.ok((await page.getByRole('status').textContent()).trim())
        if (target === middle) {
          assert.equal(await middle.getAttribute('aria-label'), lastName)
        }
      }
      await page.getByRole('button').click()
      await first.click()
      assert.equal(
        await cancel.evaluate(element => {
          return element.matches(':focus-visible')
        }),
        false,
      )
    }
  }

  const note = 'متن ۱۲۳ — Dook 456!\n'.repeat(30)

  for (const language of ['en', 'fa']) {
    const rtl = language === 'fa'
    for (const theme of ['light', 'dark']) {
      const story =
        base +
        `iframe.html?viewMode=story&id=tokens--bilingual&globals=language:${language};theme:${theme}`
      await page.goto(story)
      const editor = page.getByRole('textbox', {
        name: rtl ? 'یادداشت' : 'Note',
      })
      await editor.waitFor()
      await page.evaluate(() => {
        return document.fonts.ready
      })
      await page.addScriptTag({ content: axe.source })
      await audit(page)
      await page.screenshot({
        path: `review/bilingual-${language}-${theme}.png`,
      })
      assert.equal(
        await page.locator('main').evaluate(element => {
          return getComputedStyle(element).direction
        }),
        rtl ? 'rtl' : 'ltr',
      )
      assert.equal(
        await page.locator('h1 bdi').evaluate(element => {
          return getComputedStyle(element).direction
        }),
        'rtl',
      )
      assert.equal(
        await page.locator('bdi[dir=ltr]').evaluateAll(values => {
          return values.every(value => {
            return getComputedStyle(value).direction === 'ltr'
          })
        }),
        true,
      )
      assert.equal(
        await page.locator('footer bdi').first().textContent(),
        rtl ? '۳۲' : '32',
      )
      await page.keyboard.press('Tab')
      await checkFocus(editor)
      assert.equal(
        await editor.evaluate(element => {
          return getComputedStyle(element).direction
        }),
        'ltr',
      )
      assert.equal(
        await page.locator('main p bdi').textContent(),
        'https://example.org/design/workspace?version=2&view=notes#layout',
      )
      assert.equal(
        await page.locator('time').getAttribute('datetime'),
        '2026-12-31',
      )
      await editor.fill(note)
      assert.equal(
        await editor.evaluate(element => {
          return getComputedStyle(element).direction
        }),
        'rtl',
      )
      await editor.evaluate(element => {
        element.setSelectionRange(55, 62, 'backward')
        element.scrollTop = 42
      })
      // Change the host language without transferring focus to the manager toolbar.
      await editor.evaluate((element, isRtl) => {
        document.documentElement.lang = isRtl ? 'en' : 'fa'
        document.documentElement.dir = isRtl ? 'ltr' : 'rtl'
      }, rtl)
      await page.evaluate(() => {
        return document.fonts.ready
      })
      await checkFocus(editor)
      assert.deepEqual(
        await editor.evaluate(element => {
          return [
            element.value,
            element.selectionStart,
            element.selectionEnd,
            element.selectionDirection,
            element.scrollTop,
          ]
        }),
        [note, 55, 62, 'backward', 42],
      )
      const longTitle = 'Dook'.repeat(45)
      await page.setViewportSize({ width: 320, height: 720 })
      await page.goto(story + '&args=title:' + longTitle)
      await editor.waitFor()
      assert.equal(await page.getByRole('heading').textContent(), longTitle)
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%'
      })
      assert.ok(
        await page.evaluate(() => {
          return (
            document.documentElement.scrollWidth <= innerWidth &&
            document.querySelector('main').getBoundingClientRect().top >= 0
          )
        }),
      )
      await page.setViewportSize({ width: 390, height: 720 })
    }
  }

  const iconStory = base + 'iframe.html?viewMode=story&id=components-icon--icon'
  const glyph = page.locator('#storybook-root svg')

  for (const language of ['en', 'fa']) {
    for (const theme of ['light', 'dark']) {
      for (const size of [16, 18, 20, 24]) {
        const args =
          size === 18 ? '' : `&args=size:${size};mirrorInRtl:false;glyph:Search`
        await page.goto(
          `${iconStory}&globals=language:${language};theme:${theme}${args}`,
        )
        await glyph.waitFor()
        const bounds = await glyph.boundingBox()
        assert.deepEqual([bounds.width, bounds.height], [size, size])
        assert.equal(await glyph.getAttribute('aria-hidden'), 'true')
        assert.equal(await glyph.getAttribute('focusable'), 'false')
        assert.equal(await glyph.getAttribute('stroke-width'), '1.75')
        assert.ok(
          await glyph.evaluate(element => {
            return (
              getComputedStyle(element).stroke ===
              getComputedStyle(element.parentElement).color
            )
          }),
        )
        assert.equal(
          await glyph.evaluate(element => {
            return getComputedStyle(element).scale.startsWith('-1')
          }),
          language === 'fa' && size === 18,
        )
        assert.equal(
          await glyph.evaluate(
            (element, direction) => {
              element.parentElement.dir = direction
              return getComputedStyle(element).scale.startsWith('-1')
            },
            language === 'fa' ? 'ltr' : 'rtl',
          ),
          language === 'en' && size === 18,
        )
      }
    }
  }

  const checkboxStory =
    base + 'iframe.html?viewMode=story&id=components-checkbox--checkbox'
  const checkbox = page.getByRole('checkbox').first()

  for (const theme of ['light', 'dark']) {
    await page.goto(
      `${checkboxStory}&globals=theme:${theme}&args=indeterminate:true;required:true;description:On this device`,
    )
    await page.getByRole('checkbox', { name: 'Remember me' }).waitFor()
    await page.addScriptTag({ content: axe.source })
    await audit(page)
    assert.equal(await checkbox.getAttribute('aria-checked'), 'mixed')
    assert.equal(await checkbox.getAttribute('aria-required'), 'true')
    assert.equal(
      await checkbox.evaluate(element => {
        return document
          .getElementById(element.getAttribute('aria-describedby'))
          .textContent.trim()
      }),
      'On this device',
    )

    await page.keyboard.press('Tab')
    assert.ok(
      await checkbox.evaluate(element => {
        return (
          element.matches(':focus-visible') &&
          getComputedStyle(element).outlineWidth === '2px'
        )
      }),
    )
    await page.keyboard.press('Space')
    await page.locator('[role=checkbox][aria-checked=true]').waitFor()
    const input = page.locator('input[name=remember]')
    assert.equal(
      await input.evaluate(element => {
        const form = document.createElement('form')
        form.id = 'preferences'
        document.body.append(form)
        element.setAttribute('form', form.id)
        return new FormData(form).get('remember')
      }),
      'on',
    )
    await checkbox.click()
    await page.locator('[role=checkbox][aria-checked=false]').waitFor()
    assert.ok(
      await input.evaluate(element => {
        return element.validity.valueMissing
      }),
    )
  }

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(
    checkboxStory +
      '&globals=language:fa&args=disabled:true;checked:true;size:small;showDescription:false',
  )
  await checkbox.waitFor()
  assert.ok(await checkbox.isDisabled())
  assert.equal(
    await checkbox
      .locator('path')
      .first()
      .evaluate(element => {
        return getComputedStyle(element).transitionDuration
      }),
    '0s',
  )
  await page.emulateMedia({ reducedMotion: 'no-preference' })

  const radioStory =
    base + 'iframe.html?viewMode=story&id=components-radiogroup--radio-group'
  const radios = page.getByRole('radio')

  for (const language of ['en', 'fa']) {
    const theme = language === 'fa' ? 'dark' : 'light'
    await page.goto(
      `${radioStory}&globals=theme:${theme};language:${language}&args=disableLight:true`,
    )
    const group = page.getByRole('radiogroup', {
      name: language === 'fa' ? 'ظاهر' : 'Appearance',
    })
    await group.waitFor()
    await page.addScriptTag({ content: axe.source })
    await audit(page)
    assert.ok(await radios.nth(1).isDisabled())
    assert.ok(
      await group.locator('label').evaluateAll(rows => {
        return rows.every(row => {
          const edge =
            getComputedStyle(row).direction === 'rtl' ? 'left' : 'right'
          const circle = row.querySelector('input').getBoundingClientRect()
          return (
            row.offsetHeight >= 44 &&
            row.scrollWidth <= row.clientWidth &&
            Math.abs(circle[edge] - row.getBoundingClientRect()[edge]) < 1
          )
        })
      }),
    )
    await page.screenshot({
      path: `review/radio-group-${language}-${theme}.png`,
    })
    await page.keyboard.press('Tab')
    assert.ok(
      await radios.first().evaluate(input => {
        return (
          input.matches(':focus-visible') &&
          getComputedStyle(input.closest('label')).outlineWidth === '2px'
        )
      }),
    )
    await page.keyboard.press('ArrowDown')
    await page
      .getByRole('radio', {
        checked: true,
        name: language === 'fa' ? 'تیره' : 'Dark',
      })
      .waitFor()
    assert.equal(
      await group.evaluate(element => {
        const form = document.createElement('form')
        form.append(element.cloneNode(true))
        return new FormData(form).get('appearance')
      }),
      'dark',
    )
    await group.evaluate(element => {
      element.after(document.createElement('button'))
    })
    await page.keyboard.press('Tab')
    assert.equal(await group.locator(':focus').count(), 0)
    await group.locator('label').first().click()
    assert.ok(await radios.first().isChecked())
  }

  await page.goto(radioStory + '&args=value:none;required:true')
  await radios.first().waitFor()
  assert.ok(
    await radios.first().evaluate(input => {
      return input.validity.valueMissing
    }),
  )
  assert.equal(await page.getByRole('radio', { checked: true }).count(), 0)
  await page.keyboard.press('Tab')
  await page.keyboard.press('ArrowDown')
  assert.ok(await radios.nth(1).isChecked())

  await page.goto(radioStory + '&globals=motion:full')
  await radios.first().waitFor()
  const dot = page.locator('[data-radio-dot]')
  const midway = await dot.evaluate(async element => {
    const group = element.closest('[role=radiogroup]')
    const start = element.getBoundingClientRect().top
    group.querySelectorAll('input')[2].click()
    await Promise.resolve()
    await new Promise(resolve => {
      requestAnimationFrame(resolve)
    })
    const moving = group.querySelector('[data-radio-dot]')
    const [travel] = moving.getAnimations()
    travel.pause()
    travel.currentTime = 50
    const position = moving.getBoundingClientRect().top
    const end = group.querySelector(':checked').getBoundingClientRect().top
    return {
      start,
      position,
      end,
      duration: travel.effect.getTiming().duration,
    }
  })
  assert.equal(midway.duration, 210)
  assert.ok(midway.start < midway.position && midway.position < midway.end)
  await page.keyboard.press('Tab')
  await page.keyboard.press('ArrowUp')
  assert.ok(await radios.nth(1).isChecked())
  const restart = await dot.evaluate(element => {
    const [travel] = element.getAnimations()
    travel.pause()
    travel.currentTime = 0
    return element.getBoundingClientRect().top
  })
  assert.ok(Math.abs(restart - midway.position) < 1)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert.equal(
    await dot.evaluate(element => {
      return element.getAnimations().length
    }),
    0,
  )
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(radioStory + '&globals=motion:reduce')
  await radios.last().click()
  assert.equal(
    await dot.evaluate(element => {
      return element.getAnimations().length
    }),
    0,
  )

  const segmentStory =
    base +
    'iframe.html?viewMode=story&id=components-segmentedcontrol--segmented-control'
  const surface = page.locator('[data-segment-indicator]')
  const segmentViewport = page.viewportSize()
  await page.setViewportSize({ width: 390, height: 320 })

  for (const language of ['en', 'fa']) {
    const rtl = language === 'fa'
    const theme = rtl ? 'dark' : 'light'
    await page.goto(
      `${segmentStory}&globals=theme:${theme};language:${language};motion:reduce&args=value:dark;icons:${!rtl}`,
    )
    const group = page.getByRole('radiogroup', {
      name: rtl ? 'ظاهر' : 'Appearance',
    })
    await group.waitFor()
    await page.addScriptTag({ content: axe.source })
    await audit(page)
    await page.screenshot({
      path: `review/segmented-control-${language}-${theme}.png`,
    })
    await page.keyboard.press('Tab')
    assert.ok(
      await radios.nth(1).evaluate(input => {
        return (
          input.matches(':focus-visible') &&
          getComputedStyle(input.closest('label')).outlineWidth === '2px'
        )
      }),
    )
    await page.keyboard.press(rtl ? 'ArrowLeft' : 'ArrowRight')
    assert.ok(await radios.last().isChecked())
    await page.keyboard.press('Home')
    assert.ok(await radios.first().isChecked())
    await page.keyboard.press('End')
    assert.ok(await radios.last().isChecked())
    assert.ok(
      await surface.evaluate(element => {
        return (
          element.getAnimations().length === 0 &&
          element.parentElement.offsetHeight >= 44 &&
          element.offsetHeight === 28 &&
          element.parentElement.querySelector('input:checked')?.value ===
            'system'
        )
      }),
    )
    await group.locator('label').first().click()
    assert.ok(await radios.first().isChecked())
  }

  await page.goto(
    segmentStory + '&globals=motion:full&args=value:light;disableDark:true',
  )
  await surface.waitFor()
  await page.keyboard.press('Tab')
  await page.keyboard.press('ArrowRight')
  assert.ok(await radios.last().isChecked())
  assert.equal(
    await surface.evaluate(element => {
      return element.getAnimations()[0]?.effect.getTiming().duration
    }),
    210,
  )
  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert.equal(
    await surface.evaluate(element => {
      return element.getAnimations().length
    }),
    0,
  )
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize(segmentViewport)

  const switchStory =
    base + 'iframe.html?viewMode=story&id=components-switch--switch'
  const preference = page.getByRole('switch')
  const thumb = preference.locator('[data-switch-thumb]')
  const previousViewport = page.viewportSize()

  for (const language of ['en', 'fa']) {
    const name = language === 'fa' ? 'کاهش حرکت' : 'Reduce motion'

    for (const theme of ['light', 'dark']) {
      await page.setViewportSize({
        width: theme === 'light' ? 320 : 390,
        height: 240,
      })
      await page.goto(
        `${switchStory}&globals=theme:${theme};language:${language}`,
      )
      await page.getByRole('switch', { name, exact: true }).waitFor()
      await page.addScriptTag({ content: axe.source })
      await audit(page)
      assert.ok(
        await preference.evaluate(element => {
          return (
            element.offsetHeight >= 44 &&
            element.scrollWidth <= element.clientWidth &&
            document
              .getElementById(element.getAttribute('aria-describedby'))
              .textContent.trim() ===
              (getComputedStyle(element).direction === 'rtl'
                ? 'پویانمایی‌ها را محدود کنید'
                : 'Limit animated transitions')
          )
        }),
      )
      await page.screenshot({
        path: `review/switch-${language}-${theme}-off.png`,
      })
      async function trackColor() {
        return thumb.evaluate(element => {
          return getComputedStyle(element.parentElement).backgroundColor
        })
      }

      const offColor = await trackColor()
      await preference.hover()
      await preference.evaluate(async element => {
        await Promise.all(
          element.getAnimations({ subtree: true }).map(animation => {
            return animation.finished
          }),
        )
      })
      assert.equal(await trackColor(), offColor)
      await page.mouse.move(0, 0)
      const before = await thumb.boundingBox()
      assert.equal(before.width, 16)
      await page.keyboard.press('Tab')
      assert.ok(
        await preference.evaluate(element => {
          return (
            element.matches(':focus-visible') &&
            getComputedStyle(element).outlineWidth === '2px'
          )
        }),
      )
      await page.keyboard.press('Space')
      await page.getByRole('switch', { name, checked: true }).waitFor()
      const midpoint = await thumb.evaluate(async element => {
        const transitions = element.getAnimations({ subtree: true })

        // At 35% of the duration the easing curve reaches half travel.
        for (const transition of transitions) {
          transition.pause()
          transition.currentTime = 175
        }

        const widths = Array.from(
          element.querySelectorAll('circle'),
          circle => {
            return circle.getBoundingClientRect().width
          },
        )

        await Promise.all(
          transitions.map(transition => {
            transition.play()
            return transition.finished
          }),
        )

        return widths
      })

      assert.deepEqual(midpoint, [8, 8])
      assert.notEqual(await trackColor(), offColor)
      assert.equal(
        (await thumb.boundingBox()).x - before.x,
        language === 'fa' ? -14 : 14,
      )
      await page.screenshot({ path: `review/switch-${language}-${theme}.png` })
      await preference.click()
      await page.getByRole('switch', { name, checked: false }).waitFor()
    }
  }

  await page.setViewportSize(previousViewport)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(
    switchStory +
      '&args=disabled:true;checked:true;size:small;showDescription:false',
  )
  await preference.waitFor()
  assert.ok(await preference.isDisabled())
  assert.equal(
    await thumb.evaluate(element => {
      return getComputedStyle(element).transitionDuration
    }),
    '0s',
  )
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(switchStory + '&globals=motion:reduce')
  await preference.click()
  await page.getByRole('switch', { checked: true }).waitFor()
  assert.equal(
    await preference.evaluate(element => {
      return element.getAnimations({ subtree: true }).length
    }),
    0,
  )

  const labelStory =
    base + 'iframe.html?viewMode=story&id=components-label--label'
  const label = page.locator('#storybook-root label')
  const field = page.locator('#storybook-root input[data-input-root]')
  const labelViewport = page.viewportSize()
  await page.setViewportSize({ width: 320, height: 240 })
  for (const language of ['en', 'fa']) {
    const theme = language === 'fa' ? 'dark' : 'light'
    const url = `${labelStory}&globals=language:${language};theme:${theme}`
    await page.goto(url)
    await label.waitFor()
    await page.addScriptTag({ content: axe.source })
    await audit(page)
    assert.equal(
      await label.getAttribute('for'),
      await field.getAttribute('id'),
    )
    assert.equal(
      await label.evaluate(element => {
        return getComputedStyle(element).direction
      }),
      language === 'fa' ? 'rtl' : 'ltr',
    )
    await page.screenshot({ path: `review/label-${language}-${theme}.png` })
    await label.click()
    assert.ok(
      await field.evaluate(element => {
        return element === document.activeElement
      }),
    )
    await field.evaluate(element => {
      element.type = 'checkbox'
    })
    await label.click()
    assert.ok(await field.isChecked())
    const marker = label.locator('[aria-hidden="true"]')
    assert.equal(await marker.count(), 0)
    await page.goto(url + '&args=required:true')
    await marker.waitFor()
    assert.equal((await marker.innerText()).trim(), '*')
    assert.ok(
      await field.evaluate(element => {
        return element.required && element.validity.valueMissing
      }),
    )
    await page.addScriptTag({ content: axe.source })
    await audit(page)
    await page.screenshot({
      path: `review/label-${language}-${theme}-required.png`,
    })
    await marker.click()
    assert.ok(
      await field.evaluate(element => {
        return element === document.activeElement
      }),
    )
    await page.goto(url + '&args=size:small;disabled:true')
    await label.click({ force: true })
    assert.ok(await field.isDisabled())
    assert.ok(
      !(await field.evaluate(element => {
        return element === document.activeElement
      })),
    )
    await page.goto(url + '&args=size:large;label:' + 'A'.repeat(100))
    await label.waitFor()
    assert.ok(
      await label.evaluate(element => {
        return (
          element.clientHeight >
            parseFloat(getComputedStyle(element).lineHeight) &&
          document.documentElement.scrollWidth <= window.innerWidth
        )
      }),
    )
  }
  const fieldStory =
    base + 'iframe.html?viewMode=story&id=components-field--field'
  const inputStory =
    base + 'iframe.html?viewMode=story&id=components-input--input'
  const errorMessage = page.locator('#storybook-root [role="alert"]')
  const hint = page.locator('#storybook-root p:not([role])')

  async function inputAppearance() {
    return field.evaluate(async element => {
      await Promise.all(
        element.getAnimations().map(animation => {
          return animation.finished
        }),
      )
      const style = getComputedStyle(element)
      return {
        fill: style.backgroundColor,
        outline: style.outlineWidth,
        color: style.outlineColor,
        border: style.borderWidth,
        duration: style.transitionDuration,
      }
    })
  }

  for (const language of ['en', 'fa']) {
    const theme = language === 'fa' ? 'dark' : 'light'
    const globals = `&globals=language:${language};theme:${theme}`
    await page.mouse.move(0, 0)
    await page.setViewportSize({ width: 320, height: 440 })
    const groupStoryId = 'components-fieldgroup--field-group'
    await page.goto(
      base + 'iframe.html?viewMode=story&id=' + groupStoryId + globals,
    )
    const group = page.getByRole('group', {
      name: language === 'fa' ? 'اطلاعات تماس' : 'Contact details',
    })
    await group.waitFor()
    await page.addScriptTag({ content: axe.source })
    await audit(page)
    const inputs = group.getByRole('textbox')
    assert.equal(await inputs.count(), 2)
    const groupHintId = await hint.getAttribute('id')
    assert.equal(await group.getAttribute('aria-describedby'), groupHintId)
    assert.equal(await group.locator('input[aria-describedby]').count(), 0)
    const legendBox = await group.locator('legend').boundingBox()
    assert.equal(
      (await hint.boundingBox()).y - legendBox.y - legendBox.height,
      8,
    )
    const firstBox = await inputs.first().boundingBox()
    assert.equal(
      (await group.locator('label').last().boundingBox()).y -
        firstBox.y -
        firstBox.height,
      16,
    )
    assert.ok(
      await group.evaluate(element => {
        return (
          element.scrollWidth <= element.clientWidth &&
          document.documentElement.scrollWidth <= innerWidth
        )
      }),
    )
    await page.screenshot({
      path: `review/field-group-${language}-${theme}.png`,
    })
    await inputs.first().fill('draft')
    async function updateGroup(updatedArgs) {
      await page.evaluate(
        ({ storyId, updatedArgs }) => {
          window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', {
            storyId,
            updatedArgs,
          })
        },
        { storyId: groupStoryId, updatedArgs },
      )
    }
    await updateGroup({ showError: true })
    await errorMessage.waitFor()
    assert.equal(
      await group.getAttribute('aria-describedby'),
      `${groupHintId} ${await errorMessage.getAttribute('id')}`,
    )
    assert.equal(await group.getAttribute('aria-invalid'), 'true')
    assert.equal(await inputs.first().inputValue(), 'draft')
    await audit(page)
    await updateGroup({ disabled: true, showHint: false, showError: false })
    await group.locator('input[disabled]').last().waitFor()
    assert.equal(await group.locator('input[disabled]').count(), 2)
    assert.equal(await group.getAttribute('aria-describedby'), null)
    assert.equal(await group.getAttribute('aria-invalid'), null)

    await page.setViewportSize({ width: 320, height: 240 })
    await page.goto(inputStory + globals)
    await field.waitFor()
    await page.addScriptTag({ content: axe.source })
    await audit(page)
    assert.ok((await field.boundingBox()).height >= 44)
    await page.screenshot({ path: `review/input-${language}-${theme}.png` })
    const idle = await inputAppearance()
    assert.equal(idle.border, '0px')
    assert.equal(idle.outline, '0px')
    assert.equal(idle.duration, '0.15s')
    await field.hover()
    assert.notEqual((await inputAppearance()).fill, idle.fill)
    await page.mouse.move(0, 0)
    await page.keyboard.press('Tab')
    const focused = await inputAppearance()
    assert.equal(focused.border, '0px')
    assert.equal(focused.outline, '2px')
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })
    assert.equal((await inputAppearance()).outline, '2px')
    assert.equal((await inputAppearance()).duration, '0s')
    await page.emulateMedia({
      forcedColors: 'none',
      reducedMotion: 'no-preference',
    })
    await page.goto(inputStory + globals + ';motion:reduce&args=invalid:true')
    await field.waitFor()
    const invalid = await inputAppearance()
    assert.equal(invalid.duration, '0s')
    assert.equal(invalid.outline, '1px')
    await field.focus()
    assert.deepEqual(await inputAppearance(), { ...focused, duration: '0s' })
    await page.goto(
      inputStory + globals + '&args=type:url;size:large;readonly:true',
    )
    await field.waitFor()
    assert.equal(await field.getAttribute('dir'), 'ltr')
    assert.ok(!(await field.isEditable()))
    assert.ok((await field.boundingBox()).height >= 52)

    await page.goto(fieldStory + globals)
    await hint.waitFor()
    await page.addScriptTag({ content: axe.source })
    await audit(page)
    const controlId = await field.getAttribute('id')
    const hintId = await hint.getAttribute('id')
    assert.equal(await label.getAttribute('for'), controlId)
    assert.equal(await field.getAttribute('aria-describedby'), hintId)
    assert.equal(await field.getAttribute('aria-invalid'), null)
    await page.screenshot({ path: `review/field-${language}-${theme}.png` })
    const draft = language === 'fa' ? 'شخصی' : 'Personal'
    await page.keyboard.press('Tab')
    await inputAppearance()
    await page.screenshot({
      path: `review/field-${language}-${theme}-focus.png`,
    })
    await field.fill(draft)
    await field.evaluate(element => {
      element.setSelectionRange(1, 3)
    })
    const originalInput = await field.elementHandle()
    for (const showError of [true, false]) {
      await page.evaluate(showError => {
        window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', {
          storyId: 'components-field--field',
          updatedArgs: { showError },
        })
      }, showError)
      await errorMessage.waitFor({ state: showError ? 'visible' : 'detached' })
      if (showError) {
        const errorId = await errorMessage.getAttribute('id')
        assert.equal(
          await field.getAttribute('aria-describedby'),
          `${hintId} ${errorId}`,
        )
        assert.equal(await field.getAttribute('aria-invalid'), 'true')
        await audit(page)
        await page.screenshot({
          path: `review/field-${language}-${theme}-error.png`,
        })
        assert.equal((await inputAppearance()).color, focused.color)
        const next = language === 'fa' ? 'en' : 'fa'
        await page.evaluate(language => {
          window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateGlobals', {
            globals: { language },
          })
        }, next)
        await page
          .getByRole('textbox', {
            name: next === 'fa' ? 'نام فضای کاری' : 'Workspace name',
          })
          .waitFor()
        assert.equal(await errorMessage.getAttribute('id'), errorId)
      } else {
        assert.equal(await field.getAttribute('aria-describedby'), hintId)
        assert.equal(await field.getAttribute('aria-invalid'), null)
      }
      assert.deepEqual(
        await originalInput.evaluate(element => {
          return [
            element === document.activeElement,
            element.id,
            element.value,
            element.selectionStart,
            element.selectionEnd,
          ]
        }),
        [true, controlId, draft, 1, 3],
      )
    }
    await page.goto(
      fieldStory +
        globals +
        '&args=disabled:true;showHint:false;required:false;size:small',
    )
    await field.waitFor()
    assert.ok(await field.isDisabled())
    assert.equal(await field.getAttribute('aria-describedby'), null)
    assert.equal(await field.getAttribute('required'), null)
    const disabled = await inputAppearance()
    assert.notEqual(disabled.fill, idle.fill)
    await field.hover()
    assert.equal((await inputAppearance()).fill, disabled.fill)
    await page.mouse.move(0, 0)
    await page.goto(fieldStory + globals + '&args=showError:true')
    await errorMessage.waitFor()
    await field.fill(draft)
    await field.blur()
    assert.equal((await inputAppearance()).outline, '1px')
    await page.screenshot({
      path: `review/field-${language}-${theme}-invalid.png`,
    })
    await page.goto(
      fieldStory + globals + '&args=showError:true;error:' + 'A'.repeat(100),
    )
    await errorMessage.waitFor()
    assert.ok(
      await page.evaluate(() => {
        return document.documentElement.scrollWidth <= window.innerWidth
      }),
    )
  }
  await page.setViewportSize(labelViewport)

  const selectStory =
    base + 'iframe.html?viewMode=story&id=components-select--select'
  const trigger = page.getByRole('combobox')
  const listbox = page.getByRole('listbox')
  const workspace = page.locator('input[name=workspace]')

  await page.setViewportSize({ width: 320, height: 480 })
  for (const language of ['en', 'fa']) {
    const persian = language === 'fa'
    for (const theme of ['light', 'dark']) {
      await page.goto(
        selectStory + `&globals=language:${language};theme:${theme}`,
      )
      await trigger.waitFor()
      await page.addScriptTag({ content: axe.source })
      await audit(page)
      assert.equal(
        await trigger.getAttribute('aria-label'),
        persian ? 'فضای کاری' : 'Workspace',
      )
      assert.ok((await trigger.boundingBox()).height >= 44)
      assert.equal(
        await workspace.evaluate(input => {
          return input.validity.valueMissing
        }),
        true,
      )
      await trigger.press('ArrowDown')
      await listbox.waitFor()
      await page.locator('[data-highlighted][data-value=personal]').waitFor()
      await page.keyboard.press('ArrowDown')
      await page.locator('[data-highlighted][data-value=work]').waitFor()
      await page.keyboard.press('Enter')
      assert.equal(await workspace.inputValue(), 'work')
      await trigger.click()
      const chosen = page.getByRole('option', { selected: true })
      await chosen.waitFor()
      await listbox.evaluate(async node => {
        await Promise.all(
          node.getAnimations().map(animation => {
            return animation.finished
          }),
        )
      })
      assert.equal(await chosen.innerText(), persian ? 'کاری' : 'Work')
      assert.equal(
        await listbox.evaluate(node => {
          return getComputedStyle(node).direction
        }),
        persian ? 'rtl' : 'ltr',
      )
      assert.ok((await chosen.boundingBox()).height >= 44)
      const mark = await chosen.locator('svg').boundingBox()
      const row = await chosen.boundingBox()
      assert.equal(mark.x < row.x + row.width / 2, persian)
      await audit(page)
      await page.screenshot({
        animations: 'disabled',
        path: `review/select-${language}-${theme}.png`,
      })
      const hovered = page.getByRole('option').first()
      await hovered.hover()
      assert.deepEqual(
        await hovered.evaluate(node => {
          const style = getComputedStyle(node)
          return [
            node.hasAttribute('data-highlighted'),
            style.outlineStyle,
            style.borderWidth,
          ]
        }),
        [true, 'none', '0px'],
      )
      assert.equal(await listbox.locator('svg').count(), 1)
      await page.keyboard.press('Home')
      await page.keyboard.press('Escape')
      await listbox.waitFor({ state: 'hidden' })
      assert.equal(await workspace.inputValue(), 'work')
      assert.ok(
        await trigger.evaluate(node => {
          return node.matches(':focus')
        }),
      )
      await trigger.dispatchEvent('keydown', {
        key: persian ? 'ش' : 'p',
        bubbles: true,
      })
      assert.equal(await workspace.inputValue(), 'personal')

      const original = await trigger.elementHandle()
      await trigger.click()
      await page.evaluate(
        language => {
          window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateGlobals', {
            globals: { language },
          })
        },
        persian ? 'en' : 'fa',
      )
      await page
        .getByRole('option', {
          selected: true,
          name: persian ? 'Personal' : 'شخصی',
        })
        .waitFor()
      assert.equal(
        await listbox.evaluate(node => {
          return getComputedStyle(node).direction
        }),
        persian ? 'ltr' : 'rtl',
      )
      assert.ok(
        await original.evaluate(node => {
          return node.matches(':focus')
        }),
      )
      await page.locator('[data-value=work]').click()
      assert.equal(
        await workspace.evaluate(input => {
          const form = document.createElement('form')
          input.before(form)
          form.append(input)
          return new FormData(form).get('workspace')
        }),
        'work',
      )
    }
  }

  await page.goto(selectStory + '&globals=motion:system')
  await trigger.waitFor()
  const transitions = await page.evaluateHandle(() => {
    const recorded = []
    document.addEventListener('transitionrun', event => {
      if (event.target.role === 'listbox' && event.propertyName === 'opacity') {
        recorded.push([
          event.target.dataset.state,
          getComputedStyle(event.target).transitionDuration,
        ])
      }
    })
    return recorded
  })
  await trigger.press('ArrowDown')
  await page.waitForFunction(events => {
    return events.length === 1
  }, transitions)
  await listbox.evaluate(async node => {
    await Promise.all(
      node.getAnimations().map(animation => {
        return animation.finished
      }),
    )
  })
  await page.keyboard.press('Escape')
  await page.locator('[data-select-content]').waitFor({ state: 'detached' })
  assert.deepEqual(await transitions.jsonValue(), [
    ['open', '0.21s'],
    ['closed', '0.15s'],
  ])

  for (const preference of ['system', 'reduce']) {
    await page.emulateMedia({
      reducedMotion: preference === 'system' ? 'reduce' : 'no-preference',
    })
    await page.goto(selectStory + '&globals=motion:' + preference)
    await trigger.press('ArrowDown')
    assert.equal(
      await listbox.evaluate(node => {
        return getComputedStyle(node).transitionDuration
      }),
      '0s',
    )
    await page.keyboard.press('Escape')
    await page.locator('[data-select-content]').waitFor({ state: 'detached' })
  }

  await page.goto(selectStory + '&args=disabled:true')
  await trigger.waitFor()
  assert.ok(await trigger.isDisabled())
  assert.ok(await workspace.isDisabled())

  const textAreaStory =
    base + 'iframe.html?viewMode=story&id=components-textarea--text-area'
  const textArea = page.getByRole('textbox')

  await page.setViewportSize({ width: 320, height: 440 })
  for (const language of ['en', 'fa']) {
    const theme = language === 'fa' ? 'dark' : 'light'
    const globals = `&globals=language:${language};theme:${theme}`
    await page.goto(
      textAreaStory +
        globals +
        '&args=autoGrow:true;rows:2;maxRows:4;maxlength:500',
    )
    await textArea.waitFor()
    await page.addScriptTag({ content: axe.source })
    await audit(page)
    assert.equal(
      await textArea.getAttribute('aria-label'),
      language === 'fa' ? 'یادداشت' : 'Note',
    )
    assert.equal(await textArea.getAttribute('dir'), 'auto')
    assert.equal(await textArea.getAttribute('rows'), '2')
    assert.equal(await textArea.getAttribute('maxlength'), '500')
    assert.equal(
      await page.locator('#storybook-root output').getAttribute('aria-live'),
      'off',
    )
    assert.ok((await textArea.boundingBox()).height >= 44)

    const draft = Array.from({ length: 12 }, (_, index) => {
      return `Line ${index + 1}`
    }).join('\n')
    await textArea.fill(draft)
    const originalTextArea = await textArea.elementHandle()
    const measurements = await originalTextArea.evaluate(element => {
      const style = getComputedStyle(element)
      return {
        height: element.getBoundingClientRect().height,
        lineHeight: Number.parseFloat(style.lineHeight),
        padding:
          Number.parseFloat(style.paddingTop) +
          Number.parseFloat(style.paddingBottom),
        overflowY: style.overflowY,
        scrollHeight: element.scrollHeight,
        clientHeight: element.clientHeight,
      }
    })
    assert.ok(
      measurements.height <=
        measurements.lineHeight * 4 + measurements.padding + 2,
    )
    assert.equal(measurements.overflowY, 'auto')
    assert.ok(measurements.scrollHeight > measurements.clientHeight)
    assert.match(
      await page.locator('#storybook-root output').textContent(),
      language === 'fa' ? /نویسه باقی مانده/ : /characters remaining/,
    )

    await originalTextArea.evaluate(element => {
      element.focus()
      element.setSelectionRange(3, 10, 'backward')
    })
    const nextLanguage = language === 'fa' ? 'en' : 'fa'
    await page.evaluate(language => {
      window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateGlobals', {
        globals: { language },
      })
    }, nextLanguage)
    await page
      .getByRole('textbox', {
        name: nextLanguage === 'fa' ? 'یادداشت' : 'Note',
      })
      .waitFor()
    assert.deepEqual(
      await originalTextArea.evaluate(element => {
        return [
          element.isConnected,
          element.value,
          element.selectionStart,
          element.selectionEnd,
          element.selectionDirection,
          element === document.activeElement,
        ]
      }),
      [true, draft, 3, 10, 'backward', true],
    )

    await page.goto(
      textAreaStory + globals + '&args=maxlength:3;autoGrow:false',
    )
    await textArea.waitFor()
    await textArea.pressSequentially('four')
    assert.equal(await textArea.inputValue(), 'fou')
    assert.match(
      await page.locator('#storybook-root output').textContent(),
      language === 'fa' ? /۰/ : /0/,
    )
  }
  await page.setViewportSize(labelViewport)

  const textFieldStory =
    base + 'iframe.html?viewMode=story&id=components-textfield--text-field'
  const textFieldLabel = page.locator('#storybook-root label')
  const textFieldError = page.locator('#storybook-root [role="alert"]')
  const textFieldInput = page.locator('#storybook-root input[data-input-root]')
  const textFieldRow = textFieldInput.locator('xpath=..')

  await page.setViewportSize({ width: 320, height: 440 })
  for (const language of ['en', 'fa']) {
    const theme = language === 'fa' ? 'dark' : 'light'
    const globals = `&globals=language:${language};theme:${theme}`
    await page.goto(
      textFieldStory +
        globals +
        '&args=type:password;name:account-password;autocomplete:current-password;inputmode:text',
    )
    await textFieldInput.waitFor()
    await page.addScriptTag({ content: axe.source })
    await audit(page)
    assert.equal(
      await textFieldLabel.getAttribute('for'),
      await textFieldInput.getAttribute('id'),
    )
    assert.equal(await textFieldInput.getAttribute('name'), 'account-password')
    assert.equal(
      await textFieldInput.getAttribute('autocomplete'),
      'current-password',
    )
    assert.equal(await textFieldInput.getAttribute('inputmode'), 'text')
    assert.equal(await textFieldInput.getAttribute('type'), 'password')
    assert.equal(await textFieldInput.getAttribute('dir'), 'auto')
    assert.ok(
      await textFieldInput.evaluate(element => {
        return element.required
      }),
    )
    await page.screenshot({
      path: `review/text-field-${language}-${theme}.png`,
    })

    const rowMetrics = await textFieldRow.evaluate(element => {
      const input = element.querySelector('input')
      const button = element.querySelector('button')
      const inputBox = input.getBoundingClientRect()
      const buttonBox = button.getBoundingClientRect()
      const rtl = getComputedStyle(element).direction === 'rtl'

      return {
        buttonAtLogicalEnd: rtl
          ? Math.abs(buttonBox.right + 8 - inputBox.left) < 1
          : Math.abs(inputBox.right + 8 - buttonBox.left) < 1,
        buttonHeight: buttonBox.height,
        inputHeight: inputBox.height,
        noOverflow: element.scrollWidth <= element.clientWidth,
        rowDirection: getComputedStyle(element).direction,
      }
    })
    assert.deepEqual(rowMetrics, {
      buttonAtLogicalEnd: true,
      buttonHeight: 44,
      inputHeight: 44,
      noOverflow: true,
      rowDirection: language === 'fa' ? 'rtl' : 'ltr',
    })

    const passwordValue = language === 'fa' ? 'Dook account 123' : 'گذرواژه ۱۲۳'
    await textFieldInput.fill(passwordValue)
    await textFieldInput.evaluate(element => {
      element.setSelectionRange(2, 7, 'backward')
      element.dataset.composing = 'false'
      element.addEventListener('compositionstart', () => {
        element.dataset.composing = 'true'
      })
      element.addEventListener('compositionend', () => {
        element.dataset.composing = 'false'
      })
      element.dispatchEvent(
        new CompositionEvent('compositionstart', {
          bubbles: true,
          data: 'に',
        }),
      )
    })
    const originalTextFieldInput = await textFieldInput.elementHandle()

    await page.evaluate(() => {
      window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', {
        storyId: 'components-textfield--text-field',
        updatedArgs: { showError: true },
      })
    })
    await textFieldError.waitFor()
    assert.equal(await textFieldInput.getAttribute('aria-invalid'), 'true')
    assert.equal(
      await textFieldInput.getAttribute('aria-describedby'),
      `${await page.locator('#storybook-root p:not([role])').getAttribute('id')} ${await textFieldError.getAttribute('id')}`,
    )
    assert.equal(await textFieldInput.inputValue(), passwordValue)
    assert.deepEqual(
      await originalTextFieldInput.evaluate(element => {
        return [
          element.isConnected,
          element === document.activeElement,
          element.selectionStart,
          element.selectionEnd,
          element.selectionDirection,
          element.dataset.composing,
        ]
      }),
      [true, true, 2, 7, 'backward', 'true'],
    )
    await page.addScriptTag({ content: axe.source })
    await audit(page)

    await originalTextFieldInput.evaluate(element => {
      element.dispatchEvent(
        new CompositionEvent('compositionend', {
          bubbles: true,
          data: 'に',
        }),
      )
    })
    assert.equal(
      await originalTextFieldInput.evaluate(element => {
        return element.dataset.composing
      }),
      'false',
    )

    const nextLanguage = language === 'fa' ? 'en' : 'fa'
    await page.evaluate(language => {
      window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateGlobals', {
        globals: { language },
      })
    }, nextLanguage)
    await page.locator(`html[lang="${nextLanguage}"]`).waitFor()
    await page
      .getByRole('textbox', {
        name: nextLanguage === 'fa' ? 'گذرواژه' : 'Password',
      })
      .waitFor()
    assert.deepEqual(
      await originalTextFieldInput.evaluate(element => {
        return [
          element.isConnected,
          element === document.activeElement,
          element.value,
          element.selectionStart,
          element.selectionEnd,
          element.selectionDirection,
        ]
      }),
      [true, true, passwordValue, 2, 7, 'backward'],
    )

    const showPasswordLabel =
      nextLanguage === 'fa' ? 'نمایش گذرواژه' : 'Show password'
    const hidePasswordLabel =
      nextLanguage === 'fa' ? 'پنهان کردن گذرواژه' : 'Hide password'
    const revealButton = page.getByRole('button', { name: showPasswordLabel })
    await revealButton.waitFor()
    await revealButton.click()
    assert.equal(await originalTextFieldInput.getAttribute('type'), 'text')
    assert.equal(await originalTextFieldInput.inputValue(), passwordValue)
    await page.getByRole('button', { name: hidePasswordLabel }).click()
    assert.equal(await originalTextFieldInput.getAttribute('type'), 'password')

    await page.evaluate(() => {
      window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', {
        storyId: 'components-textfield--text-field',
        updatedArgs: { disabled: true, showError: false },
      })
    })
    await textFieldInput.waitFor()
    assert.ok(await textFieldInput.isDisabled())
    assert.equal(await textFieldError.count(), 0)
    assert.ok(
      await page.evaluate(() => {
        return document.documentElement.scrollWidth <= window.innerWidth
      }),
    )
  }
  await page.setViewportSize(labelViewport)

  const linkStory = base + 'iframe.html?viewMode=story&id=components-link--link'
  const link = page.locator('#storybook-root a')
  for (const language of ['en', 'fa']) {
    const theme = language === 'fa' ? 'dark' : 'light'
    for (const args of [
      '',
      'newTab:true;size:small',
      'indicator:none;size:large;label:' + 'A'.repeat(90),
    ]) {
      await page.goto(
        `${linkStory}&globals=language:${language};theme:${theme}&args=${args}`,
      )
      await link.waitFor()
      await page.addScriptTag({ content: axe.source })
      await audit(page)
      const blank = args.includes('newTab')
      assert.equal(await link.getAttribute('href'), 'https://example.com/')
      assert.equal(await link.getAttribute('target'), blank ? '_blank' : null)
      const bounds = await link.boundingBox()
      assert.ok(bounds.height >= 44 && bounds.width >= 44)
      assert.ok(
        await link.evaluate(element => {
          return element.scrollWidth <= element.clientWidth
        }),
      )
      if (args.includes('none')) {
        assert.equal(await link.locator('svg').count(), 0)
      } else {
        assert.equal(
          await link.locator('svg').evaluate(element => {
            return getComputedStyle(element).scale.startsWith('-1')
          }),
          language === 'fa' && !blank,
        )
      }
      await page.keyboard.press('Tab')
      assert.equal(
        await link.evaluate(element => {
          return getComputedStyle(element).outlineWidth
        }),
        '2px',
      )
    }
  }

  const playground =
    base + 'iframe.html?viewMode=story&id=components-button--button'
  const button = page.locator('#storybook-root button')

  for (const language of ['en', 'fa']) {
    for (const theme of ['light', 'dark']) {
      for (const args of [
        'variant:secondary;size:small;icon:leading',
        'size:small;icon:only',
        'size:large;loading:true',
        'variant:outline;size:large;icon:both;fullWidth:true;label:Continue with your organization account',
        'variant:ghost;icon:only',
        'variant:destructive;icon:trailing;disabled:true',
        'loading:true',
        '',
      ]) {
        await page.goto(
          `${playground}&globals=language:${language};theme:${theme}&args=${args}`,
        )
        await button.waitFor()
        await page.addScriptTag({ content: axe.source })
        await audit(page)

        const box = await button.boundingBox()
        const viewport = page.viewportSize()
        if (args.includes('size:small')) {
          assert.equal(box.height, 40)
          assert.equal(
            await button.evaluate(element => {
              const rect = element.getBoundingClientRect()
              const x = rect.x + rect.width / 2
              const y = rect.y + rect.height / 2
              return [-21, 21].every(offset => {
                return (
                  document.elementFromPoint(x, y + offset) === element &&
                  document.elementFromPoint(x + offset, y) === element
                )
              })
            }),
            true,
          )
        } else if (args.includes('size:large')) {
          assert.ok(box.height >= 52)
          if (args.includes('loading:true')) {
            assert.equal(box.height, 52)
          }
        } else {
          assert.equal(box.height, 44)
        }
        assert.ok(box.width <= viewport.width && box.height <= viewport.height)
        assert.ok(Math.abs(box.x + box.width / 2 - viewport.width / 2) < 1)
        assert.ok(Math.abs(box.y + box.height / 2 - viewport.height / 2) < 1)
        assert.equal(
          await button.isDisabled(),
          args.includes('disabled:true') || args.includes('loading:true'),
        )

        if (args.includes('fullWidth:true')) {
          assert.equal(box.width, 320)
          assert.equal(await button.locator('svg').count(), 2)
        }
        if (args.includes('icon:only')) {
          assert.equal(box.width, box.height)
          const arrow = button.locator('svg')
          assert.equal(
            await arrow.evaluate(element => {
              return parseFloat(getComputedStyle(element).width)
            }),
            args.includes('small') ? 16 : 18,
          )
          assert.equal(
            await arrow.evaluate(element => {
              return getComputedStyle(element).scale.startsWith('-1')
            }),
            language === 'fa',
          )
          assert.equal(
            await button.getAttribute('aria-label'),
            language === 'fa' ? 'ادامه' : 'Continue',
          )
        }
      }
    }
  }

  await button.hover()
  await page.mouse.down()
  await page.waitForFunction(() => {
    const element = document.querySelector('#storybook-root button')
    return (
      getComputedStyle(element.firstElementChild).scale === '0.965' &&
      getComputedStyle(element).scale === 'none'
    )
  })
  await page.mouse.up()

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(playground + '&args=label:Save')
  await page.getByRole('button', { name: 'Save' }).waitFor()
  await page.keyboard.press('Tab')
  assert.equal(
    await button.evaluate(element => {
      return (
        element.matches(':focus-visible') &&
        getComputedStyle(element).outlineStyle === 'solid'
      )
    }),
    true,
  )

  const width = (await button.boundingBox()).width
  await button.evaluate(element => {
    element.addEventListener('click', () => {
      element.dataset.activations = String(
        Number(element.dataset.activations || 0) + 1,
      )
    })
  })
  await page.keyboard.press('Enter')
  await page.keyboard.press('Space')
  assert.equal(await button.getAttribute('data-activations'), '2')

  await page.goto(playground + '&args=label:Save;loading:true')
  await button.waitFor()
  await page.keyboard.press('Tab')
  assert.equal(await button.getAttribute('aria-busy'), 'true')
  assert.equal(await button.getAttribute('aria-disabled'), 'true')
  assert.equal((await button.boundingBox()).width, width)
  assert.equal(
    await button.evaluate(element => {
      return (
        element.matches(':focus') &&
        element.getAnimations({ subtree: true }).length === 0
      )
    }),
    true,
  )
  assert.equal(
    await button.evaluate(element => {
      return element.dispatchEvent(
        new MouseEvent('click', { bubbles: true, cancelable: true }),
      )
    }),
    false,
  )

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(
    playground + '&globals=motion:reduce&args=label:Save;loading:true',
  )
  await button.waitFor()
  assert.equal(
    await button.evaluate(element => {
      return element.getAnimations({ subtree: true }).length
    }),
    0,
  )

  const managerPage = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  })

  managerPage.setDefaultTimeout(5000)
  managerPage.on('pageerror', error => {
    errors.push(error)
  })
  await managerPage.route('https://**', route => {
    return route.abort()
  })
  await managerPage.goto(base)
  await managerPage.getByRole('button', { name: 'Theme Dark' }).waitFor()

  await managerPage.waitForFunction(() => {
    return getComputedStyle(document.body).backgroundColor === 'rgb(14, 17, 21)'
  })
  await managerPage
    .frameLocator('#storybook-preview-iframe')
    .locator('html[data-theme="dark"]')
    .waitFor()
  assert.equal(
    await managerPage.locator('body').evaluate(element => {
      return getComputedStyle(element).backgroundColor
    }),
    'rgb(14, 17, 21)',
  )
  assert.deepEqual(
    await managerPage.evaluate(() => {
      return {
        sidebar: getComputedStyle(
          document.querySelector('#storybook-sidebar-region'),
        ).backgroundColor,
        toolbar: getComputedStyle(document.querySelector('.sb-bar'))
          .backgroundColor,
      }
    }),
    { sidebar: 'rgb(14, 17, 21)', toolbar: 'rgb(0, 0, 0)' },
  )
  assert.equal(
    await managerPage
      .frameLocator('#storybook-preview-iframe')
      .locator('html')
      .getAttribute('data-theme'),
    'dark',
  )
  await managerPage.screenshot({
    path: 'review/manager-dark.png',
    fullPage: true,
  })

  await managerPage.getByRole('button', { name: 'Language English' }).click()
  await managerPage.getByRole('option', { name: 'Persian' }).click()
  await managerPage.waitForFunction(() => {
    return getComputedStyle(document.body).backgroundColor === 'rgb(14, 17, 21)'
  })
  await managerPage
    .frameLocator('#storybook-preview-iframe')
    .locator('html[data-theme="dark"]')
    .waitFor()
  assert.equal(
    await managerPage
      .frameLocator('#storybook-preview-iframe')
      .locator('html')
      .getAttribute('data-theme'),
    'dark',
  )

  await managerPage.getByRole('button', { name: 'Language Persian' }).click()
  await managerPage.getByRole('option', { name: 'English' }).click()
  await managerPage.waitForFunction(() => {
    return getComputedStyle(document.body).backgroundColor === 'rgb(14, 17, 21)'
  })

  await managerPage.getByRole('button', { name: 'Theme Dark' }).click()
  await managerPage.getByRole('option', { name: 'Light' }).click()
  await managerPage.waitForFunction(() => {
    return (
      getComputedStyle(document.body).backgroundColor === 'rgb(250, 250, 250)'
    )
  })
  await managerPage
    .frameLocator('#storybook-preview-iframe')
    .locator('html[data-theme="light"]')
    .waitFor()
  assert.deepEqual(
    await managerPage.evaluate(() => {
      return {
        sidebar: getComputedStyle(
          document.querySelector('#storybook-sidebar-region'),
        ).backgroundColor,
        toolbar: getComputedStyle(document.querySelector('.sb-bar'))
          .backgroundColor,
      }
    }),
    { sidebar: 'rgb(250, 250, 250)', toolbar: 'rgb(243, 244, 246)' },
  )
  assert.equal(
    await managerPage
      .frameLocator('#storybook-preview-iframe')
      .locator('html')
      .getAttribute('data-theme'),
    'light',
  )
  await managerPage.screenshot({
    path: 'review/manager-light.png',
    fullPage: true,
  })

  await managerPage.goto(base + '?path=/story/tokens--bilingual')
  const previewFrame = managerPage.frameLocator('#storybook-preview-iframe')
  const editor = previewFrame.getByRole('textbox')
  await editor.fill(note)
  await editor.evaluate(element => {
    element.setSelectionRange(55, 62, 'backward')
    element.scrollTop = 42
  })
  const original = await editor.elementHandle()
  for (const [from, to, lang] of [
    ['English', 'Persian', 'fa'],
    ['Persian', 'English', 'en'],
  ]) {
    await managerPage.getByRole('button', { name: 'Language ' + from }).click()
    const option = managerPage.getByRole('option', { name: to })
    await option.waitFor()
    await option.click()
    await previewFrame.locator('html[lang="' + lang + '"]').waitFor()
    await previewFrame
      .getByRole('textbox', { name: lang === 'fa' ? 'یادداشت' : 'Note' })
      .waitFor()
    assert.deepEqual(
      await original.evaluate(element => {
        return [
          element.isConnected,
          element.value,
          element.selectionStart,
          element.selectionEnd,
          element.selectionDirection,
          element.scrollTop,
        ]
      }),
      [true, note, 55, 62, 'backward', 42],
    )
  }

  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
