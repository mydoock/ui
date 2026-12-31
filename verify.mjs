import assert from 'node:assert/strict'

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

  for (const language of ['en', 'fa']) {
    for (const theme of ['light', 'dark']) {
      for (const component of ['button', 'switch', 'dialog', 'colors']) {
        const id =
          component === 'colors'
            ? 'tokens-colors--palette'
            : `components-${component}--${component}`

        await page.goto(
          base +
            `iframe.html?viewMode=story&id=${id}&globals=language:${language};theme:${theme}`,
        )

        const buttons = page.locator(
          component === 'colors' ? '.tiles button' : '#storybook-root button',
        )
        const button = buttons.first()

        await button.waitFor()
        await page.addScriptTag({ content: axe.source })
        assert.equal(
          await page.locator('html').getAttribute('dir'),
          language === 'fa' ? 'rtl' : 'ltr',
        )
        assert.equal(
          await page.locator('html').getAttribute('data-theme'),
          theme,
        )
        assert.equal(await buttons.count(), component === 'colors' ? 33 : 1)
        await audit(page)
        await page.screenshot({
          path: `review/${component}-${language}-${theme}.png`,
          fullPage: true,
        })

        if (component === 'button') {
          assert.match(
            await button.innerText(),
            language === 'fa' ? /ادامه/ : /Continue/,
          )
          assert.equal(
            await button.evaluate(element => {
              return getComputedStyle(element).paddingInlineStart
            }),
            '24px',
          )
        } else if (component === 'dialog') {
          await button.press('Enter')
          await page.getByRole('dialog').waitFor()
          await page.keyboard.press('Escape')
          await page.waitForSelector('#storybook-root button:focus')
        } else if (component === 'switch') {
          await button.press('Space')
          assert.equal(await button.getAttribute('aria-checked'), 'true')
        } else {
          await page.getByRole('searchbox').fill('clay')
          assert.equal(await buttons.count(), 5)
          await page.getByRole('searchbox').clear()
          await page.locator('.tools button').last().click()
          assert.equal(await buttons.count(), 17)
          await button.click()
          await page
            .getByRole('status')
            .getByText(/--dook-color-surface-page/)
            .waitFor()
          assert.equal(
            await page.evaluate(() => {
              return navigator.clipboard.readText()
            }),
            '--dook-color-surface-page',
          )
        }
      }
    }
  }

  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
