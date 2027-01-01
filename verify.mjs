import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

import axe from 'axe-core'
import { chromium } from 'playwright'
import { preview } from 'vite'

const entry = await import('./dist/index.js')
assert.deepEqual(Object.keys(entry), [])
assert.equal(
  (await readFile('dist/styles.css', 'utf8')).trim(),
  '@source "./**/*.js";',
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
    for (const language of ['en', 'fa']) {
      await page.goto(
        server.resolvedUrls.local[0] +
          'iframe.html?id=tooling-preview--environment&viewMode=story&globals=language:' +
          language,
      )
      await page
        .getByRole('heading', {
          name: language === 'fa' ? 'دوک' : 'Dook UI',
          exact: true,
        })
        .waitFor({ timeout: 8000 })
      assert.equal(
        await page.locator('html').getAttribute('dir'),
        language === 'fa' ? 'rtl' : 'ltr',
      )
      assert.equal(
        await page.getByRole('main').evaluate(element => {
          return getComputedStyle(element).display
        }),
        'grid',
      )
      await page.addScriptTag({ content: axe.source })
      const violations = await page.evaluate(async () => {
        return (await window.axe.run('#storybook-root')).violations
      })
      assert.deepEqual(violations, [])
    }
  } finally {
    await browser.close()
  }
} finally {
  await server.close()
}
