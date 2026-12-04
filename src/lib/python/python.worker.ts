type WorkerRequest =
  | { id: string; type: 'init' }
  | { id: string; type: 'run'; code: string; timeoutMs: number; packages?: string[] }

type PyodideInterface = {
  loadPackage: (names: string | string[]) => Promise<void>
  runPythonAsync: (code: string) => Promise<unknown>
  runPython: (code: string) => unknown
}

let pyodide: PyodideInterface | undefined
let initPromise: Promise<PyodideInterface> | undefined

async function initialize() {
  if (!initPromise) {
    const runtimeUrl: string = 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/pyodide.mjs'
    initPromise = import(/* @vite-ignore */ runtimeUrl)
      .then((module: { loadPyodide: (options: { indexURL: string }) => Promise<PyodideInterface> }) =>
        module.loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/' }),
      )
  }
  pyodide = await initPromise
  return pyodide
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const message = event.data
  try {
    if (message.type === 'init') {
      await initialize()
      self.postMessage({ id: message.id, type: 'ready' })
      return
    }

    const runtime = await initialize()
    if (message.packages?.length) {
      await runtime.loadPackage(message.packages)
    }
    await runtime.runPythonAsync(`
import sys
sys.stdout = __import__('io').StringIO()
sys.stderr = __import__('io').StringIO()
`)

    await runtime.runPythonAsync(message.code)

    const stdout = runtime.runPython('sys.stdout.getvalue()') as string
    const stderr = runtime.runPython('sys.stderr.getvalue()') as string
    self.postMessage({ id: message.id, type: 'result', stdout, stderr, success: true })
  } catch (error) {
    const text = error instanceof Error ? error.message : String(error)
    let stdout = ''
    let stderr = text
    if (pyodide) {
      try {
        stdout = pyodide.runPython('sys.stdout.getvalue()') as string
        const captured = pyodide.runPython('sys.stderr.getvalue()') as string
        if (captured) stderr = captured + (text ? '\\n' + text : '')
      } catch {
        // Keep the original error if output capture itself fails.
      }
    }
    self.postMessage({ id: message.id, type: 'result', stdout, stderr, success: false })
  }
}
