import { chromium } from 'playwright'

const baseUrl = process.env.APP_URL ?? 'http://127.0.0.1:4173'
const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()
const errors = []

page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})
page.on('pageerror', (error) => errors.push(error.message))

await page.goto(`${baseUrl}/chapters/chapter-01`, { waitUntil: 'networkidle' })
await page.reload({ waitUntil: 'networkidle' })
if (!page.url().endsWith('/chapters/chapter-01')) throw new Error('Chapter route refresh failed')

await page.goto(`${baseUrl}/scratchpad`, { waitUntil: 'networkidle' })
await page.locator('.monaco-editor').first().waitFor()
await page.locator('.monaco-editor .view-lines').first().click()
await page.keyboard.press(process.platform === 'darwin' ? 'Meta+A' : 'Control+A')
await page.keyboard.insertText('print("Hello, Python")')
await page.getByRole('button', { name: 'Run code' }).click()
await page.getByText('Hello, Python', { exact: true }).waitFor({ timeout: 45000 })

await page.waitForFunction(() => {
  const saved = localStorage.getItem('python-learning-lab-progress-v1')
  return saved?.includes('Hello, Python')
})
await page.reload({ waitUntil: 'networkidle' })
await page.locator('.monaco-editor').first().waitFor()
const persisted = await page.evaluate(() => localStorage.getItem('python-learning-lab-progress-v1') ?? '')
if (!persisted.includes('Hello, Python')) throw new Error('Scratchpad draft did not persist after refresh')

await page.locator('.monaco-editor .view-lines').first().click()
await page.keyboard.press(process.platform === 'darwin' ? 'Meta+A' : 'Control+A')
await page.keyboard.insertText('raise RuntimeError("expected smoke failure")')
await page.getByRole('button', { name: 'Run code' }).click()
await page.getByText(/RuntimeError: expected smoke failure/, { exact: false }).waitFor({ timeout: 45000 })

await page.locator('.monaco-editor .view-lines').first().click()
await page.keyboard.press(process.platform === 'darwin' ? 'Meta+A' : 'Control+A')
await page.keyboard.insertText('while True:\n    pass')
await page.getByRole('button', { name: 'Run code' }).click()
await page.getByText(/Execution timed out after 8000 ms/, { exact: false }).waitFor({ timeout: 45000 })

console.log(JSON.stringify({
  chapterRefresh: 'passed',
  scratchpadPersistence: 'passed',
  pythonPrint: 'passed',
  runtimeError: 'passed',
  timeout: 'passed',
  consoleErrors: errors,
}))

await browser.close()
