// Capture screenshots of key screens for visual QA. Dev tooling.
import puppeteer from 'puppeteer-core'
import fs from 'fs'

const URL = process.env.SMOKE_URL || 'http://localhost:4173'
const EXE = process.env.CHROME || `${process.env.HOME}/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome`
const OUT = '/tmp/shots'
fs.mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: EXE,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
})
const page = await browser.newPage()
await page.setViewport({ width: 380, height: 800, deviceScaleFactor: 2 })

const clickText = async (text) => {
  await page.waitForFunction(
    (t) => [...document.querySelectorAll('button,a')].some((b) => b.textContent.includes(t)),
    { timeout: 8000 },
    text,
  )
  await page.evaluate(
    (t) => [...document.querySelectorAll('button,a')].find((b) => b.textContent.includes(t)).click(),
    text,
  )
}
const shot = async (name) => {
  await new Promise((r) => setTimeout(r, 500))
  await page.screenshot({ path: `${OUT}/${name}.png` })
  console.log('shot:', name)
}

await page.goto(`${URL}/login`, { waitUntil: 'networkidle0' })
await shot('01-login')

await clickText('Ingia kama CHP')
await page.waitForFunction(() => location.pathname === '/', { timeout: 8000 })
await shot('02-dashboard')

await page.goto(`${URL}/members`, { waitUntil: 'networkidle0' })
await shot('03-members')

await page.goto(`${URL}/learn`, { waitUntil: 'networkidle0' })
await shot('04-learn')

await page.goto(`${URL}/learn/findrisc`, { waitUntil: 'networkidle0' })
await shot('05-learn-topic')

await page.goto(`${URL}/more`, { waitUntil: 'networkidle0' })
await shot('06-more')

await browser.close()
console.log('done')
