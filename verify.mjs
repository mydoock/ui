import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

import { chromium } from 'playwright'
import { preview } from 'vite'

async function verifyBilingual(browser, base) {
  const page = await browser.newPage()
  page.setDefaultTimeout(5000)
  const frame = page.frameLocator('#storybook-preview-iframe')
  const note = frame.getByRole('textbox')
  await page.goto(base + '?path=/story/tokens-bilingual--saved-item')
  const draft = 'نسخه ۲ Dook 123\n'.repeat(30)
  await note.fill(draft)
  const editor = await note.elementHandle()
  await note.evaluate(async element => {
    await document.fonts.ready
    element.setSelectionRange(80, 90, 'backward')
    element.scrollTop = 100
  })

  for (const language of ['Persian', 'English']) {
    const persian = language === 'Persian'
    await page.getByRole('button', { name: /^Language / }).click()
    await page.getByRole('option', { name: language }).click()
    await frame
      .getByRole('textbox', { name: persian ? 'یادداشت' : 'Note' })
      .waitFor()
    assert.deepEqual(
      await note.evaluate(async (element, original) => {
        await document.fonts.ready
        return [
          element === original,
          element.value,
          element.selectionStart,
          element.selectionEnd,
          element.selectionDirection,
          element.scrollTop,
          getComputedStyle(element).direction,
        ]
      }, editor),
      [true, draft, 80, 90, 'backward', 100, 'rtl'],
    )
  }

  await page.setViewportSize({ width: 320, height: 720 })
  for (const language of ['fa', 'en']) {
    const longTitle = 'A'.repeat(180)
    const dir = language === 'fa' ? 'rtl' : 'ltr'
    await page.goto(
      base +
        'iframe.html?id=tokens-bilingual--saved-item&viewMode=story&globals=language:' +
        language +
        ';theme:' +
        (language === 'fa' ? 'dark' : 'light') +
        '&args=title:' +
        longTitle,
    )
    await page.locator('main').waitFor()
    await page.addStyleTag({ content: 'html {font-size:200%}' })
    await page.evaluate(async () => {
      await document.fonts.ready
    })
    assert.equal(await page.locator('h1 bdi').textContent(), longTitle)
    assert.equal(await page.locator('html').getAttribute('dir'), dir)
    assert.equal(
      await page.locator('section').evaluate(element => {
        return getComputedStyle(element).borderLeftWidth
      }),
      dir === 'rtl' ? '0px' : '2px',
    )
    assert.ok(
      await page.evaluate(() => {
        return (
          document.documentElement.scrollWidth <= innerWidth &&
          Array.from(document.querySelectorAll('bdi[dir=ltr]')).every(
            element => {
              return getComputedStyle(element).direction === 'ltr'
            },
          )
        )
      }),
    )
    assert.match(
      await page.locator('footer span:first-child bdi').innerText(),
      language === 'fa' ? /^[۰-۹]+$/u : /^[0-9]+$/u,
    )
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
    const violations = await page.evaluate(async () => {
      const result = await window.axe.run(document.querySelector('main'))
      return result.violations.map(item => {
        return item.id
      })
    })
    assert.deepEqual(violations, [])
  }
  await page.close()
}

const entry = await import('./dist/index.js')
assert.equal(entry.themeColors.length, 10)
assert.equal(
  await readFile('dist/styles.css', 'utf8'),
  await readFile('src/styles.css', 'utf8'),
)
await readFile('dist/index.d.ts')
await readFile('storybook-static/iframe.html')

const server = await preview({
  configFile: false,
  build: { outDir: 'storybook-static' },
  preview: { host: '127.0.0.1', port: 0 },
})

try {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    await page.goto(server.resolvedUrls.local[0] + 'iframe.html')
    await page.waitForFunction(
      () => {
        return (
          getComputedStyle(document.documentElement).getPropertyValue(
            '--primary',
          ) !== ''
        )
      },
      undefined,
      { timeout: 8000 },
    )

    for (const mode of ['light', 'dark']) {
      const colors = await page.evaluate(theme => {
        const root = document.documentElement
        root.dataset.theme = theme
        const sample = document.createElement('div')
        sample.style.backgroundColor = 'var(--primary)'
        sample.style.color = 'var(--primary-foreground)'
        sample.style.borderRadius = 'var(--radius)'
        document.body.append(sample)

        const style = getComputedStyle(sample)
        const result = [style.backgroundColor, style.color, style.borderRadius]
        sample.remove()

        return result
      }, mode)

      const black = 'rgb(0, 0, 0)'
      const white = 'rgb(255, 255, 255)'

      assert.deepEqual(
        colors,
        mode === 'dark' ? [white, black, '10px'] : [black, white, '10px'],
      )
    }

    for (const language of ['fa', 'en']) {
      for (const blocked of [false, true]) {
        const sample = await browser.newPage({
          viewport: { width: 320, height: 720 },
        })
        if (blocked) {
          await sample.route('**/*.woff2', route => {
            return route.abort()
          })
        }

        const globals =
          'language:' + language + ';theme:' + (blocked ? 'dark' : 'light')
        await sample.goto(
          server.resolvedUrls.local[0] +
            'iframe.html?id=tokens-typography--scale&viewMode=story&globals=' +
            globals,
        )
        await sample.locator('article').waitFor({ timeout: 8000 })

        const result = await sample.evaluate(async () => {
          await document.fonts.ready
          const sizes = Array.from(
            document.querySelectorAll('article > *'),
            element => {
              const style = getComputedStyle(element)

              return [style.fontSize, style.lineHeight]
            },
          )

          return {
            sizes,
            lang: document.documentElement.lang,
            fits: document.documentElement.scrollWidth <= innerWidth,
            fonts: Array.from(document.fonts)
              .filter(face => {
                return face.status !== 'unloaded'
              })
              .map(face => {
                return face.family + ':' + face.status
              }),
          }
        })

        assert.equal(result.lang, language)
        assert.ok(result.fits)
        assert.deepEqual(result.sizes, [
          ['28px', '42px'],
          ['22px', '36px'],
          ['15px', '30px'],
          ['16px', '28px'],
          ['13.5px', '24px'],
          ['12px', '20px'],
        ])
        assert.deepEqual(
          new Set(result.fonts),
          new Set(
            ['Estedad', 'Nunito Sans'].map(name => {
              return name + ':' + (blocked ? 'error' : 'loaded')
            }),
          ),
        )
        await sample.close()
      }
    }

    const motion = await browser.newPage({ reducedMotion: 'no-preference' })
    motion.setDefaultTimeout(5000)
    await motion.goto(
      server.resolvedUrls.local[0] +
        'iframe.html?id=tokens-motion--preferences&viewMode=story&globals=language:en',
    )
    const move = motion.getByRole('button', { name: 'Move indicator' })
    const indicator = motion.locator('article [aria-hidden] > div')

    await motion.addStyleTag({
      content: `
        @keyframes probe { to { opacity: 0.8 } }
        article { scroll-behavior: smooth }
        article::before { content: ''; position: absolute; animation: probe 1s infinite }
      `,
    })

    async function checkMotion(reduced) {
      await motion
        .getByText(reduced ? 'Reduced motion' : 'Standard motion', {
          exact: true,
        })
        .waitFor()
      assert.equal(
        await indicator.evaluate(element => {
          return getComputedStyle(element).transitionDuration
        }),
        reduced ? '0s' : '0.2s',
      )
      assert.deepEqual(
        await motion.locator('article').evaluate(element => {
          return [
            getComputedStyle(element).scrollBehavior,
            getComputedStyle(element, '::before').animationName,
          ]
        }),
        reduced ? ['auto', 'none'] : ['smooth', 'probe'],
      )
    }

    async function setAppMotion(value) {
      await motion.evaluate(preference => {
        document.documentElement.dataset.motion = preference
      }, value)
    }

    await checkMotion(false)

    for (const source of ['system', 'app']) {
      await indicator.evaluate(element => {
        element.style.transitionDuration = '10s'
      })
      await move.click()
      assert.ok(
        await indicator.evaluate(element => {
          return element.getAnimations().length > 0
        }),
      )

      if (source === 'system') {
        await motion.emulateMedia({ reducedMotion: 'reduce' })
      } else {
        await setAppMotion('reduce')
      }

      await checkMotion(true)
      assert.equal(
        await indicator.evaluate(element => {
          return element.getAnimations().length
        }),
        0,
      )
      assert.ok(
        await move.evaluate(element => {
          return document.activeElement === element
        }),
      )
      await indicator.evaluate(element => {
        element.style.removeProperty('transition-duration')
      })
      await setAppMotion('reduce')
      await motion.emulateMedia({ reducedMotion: 'reduce' })
      await checkMotion(true)
      await setAppMotion('system')
      await checkMotion(true)
      await motion.emulateMedia({ reducedMotion: 'no-preference' })
      await checkMotion(false)
    }

    await motion.close()

    await verifyBilingual(browser, server.resolvedUrls.local[0])
  } finally {
    await browser.close()
  }
} finally {
  await server.close()
}
