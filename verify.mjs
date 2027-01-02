import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

import { chromium } from 'playwright'
import { preview } from 'vite'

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
  } finally {
    await browser.close()
  }
} finally {
  await server.close()
}
