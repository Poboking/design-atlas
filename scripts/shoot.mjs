import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const BASE = process.env.BASE ?? 'http://127.0.0.1:4173'
const OUT = 'docs/shots'
const ROUTES = [
  ['01-reagle', 'reagle'],
  ['02-nova', 'nova'],
  ['03-vitals', 'vitals'],
  ['04-floor', 'floor'],
]

mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })

for (const [file, route] of ROUTES) {
  await page.goto(`${BASE}/#/${route}`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/${file}.png` })
  console.log(`shot ${file}`)
}

await browser.close()
