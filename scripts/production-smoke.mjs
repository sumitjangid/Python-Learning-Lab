import { chromium } from 'playwright'

const baseUrl = process.env.APP_URL ?? 'http://127.0.0.1:4173'
const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()
const errors = []
await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])

page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})
page.on('pageerror', (error) => errors.push(error.message))

await page.goto(`${baseUrl}/chapters/chapter-01`, { waitUntil: 'networkidle' })
await page.reload({ waitUntil: 'networkidle' })
if (!page.url().endsWith('/chapters/chapter-01')) throw new Error('Chapter route refresh failed')

await page.goto(baseUrl, { waitUntil: 'networkidle' })
const shell = page.locator('#root > div').first()
const initialTheme = await shell.evaluate((element) => getComputedStyle(element).backgroundColor)
if (!(await page.locator('html').evaluate((element) => element.classList.contains('dark')))) {
  throw new Error('Dark theme class was not set by default')
}
await page.getByRole('button', { name: 'Toggle theme' }).click()
const lightTheme = await shell.evaluate((element) => getComputedStyle(element).backgroundColor)
if (lightTheme === initialTheme) throw new Error(`Light and dark theme backgrounds are identical: ${lightTheme}`)
const lightText = await page.locator('.chapter-card h3').first().evaluate((element) => getComputedStyle(element).color)
const lightCard = await page.locator('.chapter-card').first().evaluate((element) => getComputedStyle(element).backgroundColor)
if (lightText === lightCard) throw new Error('Chapter card text is not visible in light theme')
if (await page.locator('html').evaluate((element) => element.classList.contains('dark'))) {
  throw new Error('Light theme toggle did not remove the dark class')
}
await page.reload({ waitUntil: 'networkidle' })
if (await page.locator('html').evaluate((element) => element.classList.contains('dark'))) {
  throw new Error('Light theme preference did not persist after refresh')
}
await page.getByRole('button', { name: 'Toggle theme' }).click()

await page.goto(`${baseUrl}/scratchpad`, { waitUntil: 'networkidle' })
await page.locator('.monaco-editor').first().waitFor()
if (!(await page.locator('.monaco-editor').first().getAttribute('class'))?.includes('vs-dark')) {
  throw new Error('Monaco editor did not start in dark theme')
}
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

let chapterSolutions = 0
let chapterExamples = 0
for (let chapterNumber = 5; chapterNumber <= 18; chapterNumber += 1) {
  const chapterId = `chapter-${String(chapterNumber).padStart(2, '0')}`
  await page.goto(`${baseUrl}/chapters/${chapterId}`, { waitUntil: 'networkidle' })
  const examples = page.locator('.code-example')
  const exampleCount = await examples.count()
  for (let index = 0; index < exampleCount; index += 1) {
    const example = examples.nth(index)
    await example.scrollIntoViewIfNeeded()
    await example.getByRole('button', { name: 'Run example' }).click()
    await example.locator('.example-output').nth(1).waitFor({ timeout: 45000 })
    const outputs = example.locator('.example-output pre')
    const expected = await outputs.nth(0).innerText()
    const actual = await outputs.nth(1).innerText()
    const normalize = (value) => value.replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n+$/, '').trim()
    if (normalize(actual) !== normalize(expected)) {
      throw new Error(`${chapterId} lesson example ${index + 1} output mismatch: ${JSON.stringify({ actual, expected })}`)
    }
    chapterExamples += 1
  }

  const exercises = page.locator('.exercise-card')
  const exerciseCount = await exercises.count()

  for (let index = 0; index < exerciseCount; index += 1) {
    const exercise = exercises.nth(index)
    await exercise.scrollIntoViewIfNeeded()
    await exercise.getByRole('button', { name: 'Show solution' }).click()
    const solution = await exercise.locator('.solution-panel pre').innerText()
    await exercise.locator('.monaco-editor .view-lines').click()
    await page.keyboard.press(process.platform === 'darwin' ? 'Meta+A' : 'Control+A')
    await page.evaluate((text) => navigator.clipboard.writeText(text), solution)
    await page.keyboard.press(process.platform === 'darwin' ? 'Meta+V' : 'Control+V')
    await exercise.getByRole('button', { name: 'Run code' }).click()
    try {
      await exercise.locator('.run-message.passed').waitFor({ timeout: 45000 })
    } catch (error) {
      console.error('Reference solution failed:', chapterId, index, await exercise.locator('h3').innerText())
      console.error('Result:', await exercise.locator('.run-message').innerText().catch(() => 'No result message'))
      console.error('Actual:', await exercise.locator('.console').first().innerText())
      console.error('Expected:', await exercise.locator('.console').nth(1).innerText())
      throw error
    }
    chapterSolutions += 1
  }
}

await page.goto(`${baseUrl}/scratchpad`, { waitUntil: 'networkidle' })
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
  chapterLessonExamples: `${chapterExamples} passed`,
  chapterExerciseSolutions: `${chapterSolutions} passed`,
  timeout: 'passed',
  consoleErrors: errors,
}))

await browser.close()
