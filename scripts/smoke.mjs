// Headless end-to-end smoke test. Registers a CHP, runs a full high-risk
// screening at a 360x640 viewport, and asserts the result + zero console
// errors. Run against a preview server: `npm run preview` then `npm run smoke`.
import puppeteer from 'puppeteer-core'

const URL = process.env.SMOKE_URL || 'http://localhost:4173'
const EXE =
  process.env.CHROME ||
  `${process.env.HOME}/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome`

const errors = []
const browser = await puppeteer.launch({
  executablePath: EXE,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
})
const page = await browser.newPage()
await page.setViewport({ width: 360, height: 640 })
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))

const log = (s) => console.log('•', s)
const $ = (sel) => page.waitForSelector(sel, { timeout: 8000 })
const type = async (sel, v) => {
  await $(sel)
  await page.type(sel, v)
}
const clickText = async (text) => {
  await page.waitForFunction(
    (t) => [...document.querySelectorAll('button,a')].some((b) => b.textContent.trim() === t),
    { timeout: 8000 },
    text,
  )
  await page.evaluate(
    (t) => [...document.querySelectorAll('button,a')].find((b) => b.textContent.trim() === t).click(),
    text,
  )
}

try {
  await page.goto(`${URL}/register`, { waitUntil: 'networkidle0' })
  log('register page loaded')
  await type('#name', 'Smoke CHP')
  await type('#rphone', '0700111222')
  await type('#rpin', '1234')
  await clickText('Fungua akaunti')
  await $('a[href="/find"]')
  log('registered + on dashboard')

  await page.goto(`${URL}/assess`, { waitUntil: 'networkidle0' })
  // Member step: text/tel/date inputs share class .field; selects are sex, ward.
  await $('main input.field')
  await page.evaluate(() => {
    // React 19 tracks value via a hidden setter; bypass it to trigger onChange.
    const setNative = (el, proto, val) => {
      Object.getOwnPropertyDescriptor(proto.prototype, 'value').set.call(el, val)
      el.dispatchEvent(new Event('input', { bubbles: true }))
      el.dispatchEvent(new Event('change', { bubbles: true }))
    }
    const inputs = [...document.querySelectorAll('main input.field')] // [study, name, phone, nationalId, ...]
    // study_id is auto-generated on mount — overwrite it (don't append).
    setNative(inputs[0], window.HTMLInputElement, 'SMK-001')
    setNative(inputs[1], window.HTMLInputElement, 'Jane Test')
    setNative(document.querySelector('input[type="date"]'), window.HTMLInputElement, '1958-01-01')
    setNative(document.querySelector('main select.field'), window.HTMLSelectElement, 'male')
  })
  await page.click('input[type="checkbox"]') // consent
  await clickText('Endelea')
  log('member step done')

  // FINDRISC step
  await page.waitForFunction(() => document.body.textContent.includes('Uzito'))
  const nums = await page.$$('input[type="number"]')
  await nums[0].type('95') // weight
  await nums[1].type('165') // height
  await nums[2].type('110') // waist
  // Yes for both yes/no questions
  await page.evaluate(() => {
    const yes = [...document.querySelectorAll('button')].filter((b) => b.textContent.trim() === 'Ndiyo')
    yes.forEach((b) => b.click())
  })
  await clickText('Endelea')
  log('findrisc step done')

  // CVD step — diabetes yes, smoker yes, bp device yes
  await page.waitForFunction(() => document.body.textContent.includes('kisukari'))
  await page.evaluate(() => {
    ;[...document.querySelectorAll('button')].filter((b) => b.textContent.trim() === 'Ndiyo').forEach((b) => b.click())
  })
  const cvdNums = await page.$$('input[type="number"]')
  await cvdNums[0].type('185') // sbp
  // dbp appears after bp device = yes
  await page.waitForFunction(() => document.querySelectorAll('input[type="number"]').length >= 2)
  const cvdNums2 = await page.$$('input[type="number"]')
  await cvdNums2[1].type('125') // dbp (crisis)
  await clickText('Endelea')
  log('cvd step done')

  // Lifestyle & context step (all optional) — capture a couple, then continue.
  await page.waitForFunction(() => document.body.textContent.includes('Maisha na mazingira'))
  await page.evaluate(() => {
    const setNative = (el, proto, val) => {
      Object.getOwnPropertyDescriptor(proto.prototype, 'value').set.call(el, val)
      el.dispatchEvent(new Event('input', { bubbles: true }))
      el.dispatchEvent(new Event('change', { bubbles: true }))
    }
    // Set the first <select> (sugary drinks) to "daily" to exercise persistence.
    const sel = document.querySelector('main select.field')
    if (sel) setNative(sel, window.HTMLSelectElement, 'daily')
  })
  await clickText('Endelea')
  log('lifestyle step done')

  // Clinical outcomes step (all optional) — skip straight through.
  await page.waitForFunction(() => document.body.textContent.includes('Matokeo ya kiafya'))
  await clickText('Endelea')
  log('outcomes step done')

  // Result
  await page.waitForFunction(() => document.body.textContent.includes('HATARI KUBWA'))
  const body = await page.evaluate(() => document.body.textContent)
  const assert = (cond, msg) => {
    if (!cond) throw new Error('ASSERT FAIL: ' + msg)
    log('ok: ' + msg)
  }
  assert(body.includes('HATARI KUBWA'), 'shows HIGH risk banner')
  assert(body.includes('Tafadhali nenda hospitali leo'), 'shows same-day referral message')
  assert(body.includes('18/18'), 'FINDRISC score 18/18')
  assert(body.includes('30% to < 40%'), 'CVD red band')
  assert(body.includes('Shinikizo la damu liko juu sana'), 'crisis warning shown')
  assert(body.includes('Ushauri binafsi'), 'personalised guidance section shown')
  assert(body.includes('Dharura — peleka sasa'), 'emergency guidance item shown')

  await clickText('Maliza na hifadhi')
  await page.waitForFunction(() => document.body.textContent.includes('Uchunguzi umehifadhiwa'))
  log('ok: saved confirmation shown')

  if (errors.length) {
    console.error('\n❌ Console/page errors:\n' + errors.join('\n'))
    process.exit(1)
  }
  console.log('\n✅ SMOKE TEST PASSED')
  await browser.close()
} catch (e) {
  console.error('\n❌ SMOKE FAILED:', e.message)
  if (errors.length) console.error('Console errors:\n' + errors.join('\n'))
  await browser.close()
  process.exit(1)
}
