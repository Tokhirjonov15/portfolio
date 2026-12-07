// resume/resume.html → public/Alex-Tokhirjonov-Resume.pdf (A4)
// 사용법: npm run resume   (로컬 Chrome 필요 — CHROME_PATH 로 경로 변경 가능)
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const here = path.dirname(fileURLToPath(import.meta.url))
const source = pathToFileURL(path.join(here, 'resume.html')).href
const output = path.join(here, '..', 'public', 'Alex-Tokhirjonov-Resume.pdf')
const chrome = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const browser = await puppeteer.launch({ executablePath: chrome })
try {
  const page = await browser.newPage()
  await page.goto(source, { waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  const pdf = await page.pdf({ path: output, format: 'A4', printBackground: true, preferCSSPageSize: true })
  // 실제 PDF 페이지 수 — 1장을 넘으면 경고
  const pages = (Buffer.from(pdf).toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length
  console.log(`Wrote ${path.relative(process.cwd(), output)} (${pages} page${pages > 1 ? 's' : ''})`)
  if (pages > 1) console.warn('Warning: resume is longer than one page.')
} finally {
  await browser.close()
}
