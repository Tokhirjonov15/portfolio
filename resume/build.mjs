// resume/en.html → public/Alex-Tokhirjonov-Resume.pdf
// resume/ko.html → public/Alex-Tokhirjonov-Resume-KO.pdf
// 사용법: npm run resume   (로컬 Chrome 필요 — CHROME_PATH 로 경로 변경 가능)
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const here = path.dirname(fileURLToPath(import.meta.url))
const targets = [
  { source: 'en.html', output: 'Alex-Tokhirjonov-Resume.pdf' },
  { source: 'ko.html', output: 'Alex-Tokhirjonov-Resume-KO.pdf' },
]
const chrome = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const browser = await puppeteer.launch({ executablePath: chrome })
try {
  for (const { source, output } of targets) {
    const page = await browser.newPage()
    await page.goto(pathToFileURL(path.join(here, source)).href, { waitUntil: 'networkidle0' })
    await page.evaluate(() => document.fonts.ready)
    const outPath = path.join(here, '..', 'public', output)
    const pdf = await page.pdf({ path: outPath, format: 'A4', printBackground: true, preferCSSPageSize: true })
    // 실제 PDF 페이지 수 — 1장을 넘으면 경고
    const pages = (Buffer.from(pdf).toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length
    console.log(`Wrote public/${output} (${pages} page${pages > 1 ? 's' : ''})`)
    if (pages > 1) console.warn(`Warning: ${output} is longer than one page.`)
    await page.close()
  }
} finally {
  await browser.close()
}
