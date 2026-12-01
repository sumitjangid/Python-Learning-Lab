export type PythonResult = {
  stdout: string
  stderr: string
  success: boolean
}

class PythonService {
  private worker: Worker | undefined
  private pending = new Map<string, (value: PythonResult) => void>()
  private initialization: Promise<void> | undefined

  private ensureWorker() {
    if (!this.worker) {
      this.worker = new Worker(new URL('./python.worker.ts', import.meta.url), { type: 'module' })
      this.worker.onmessage = (event: MessageEvent) => {
        const message = event.data
        if (message.type === 'ready') {
          const resolve = this.pending.get(message.id)
          resolve?.({ stdout: '', stderr: '', success: true })
          this.pending.delete(message.id)
        }
        if (message.type === 'result') {
          const resolve = this.pending.get(message.id)
          resolve?.({ stdout: message.stdout, stderr: message.stderr, success: message.success })
          this.pending.delete(message.id)
        }
      }
      this.worker.onerror = () => {
        for (const resolve of this.pending.values()) {
          resolve({ stdout: '', stderr: 'Python runtime failed to initialize. Please retry.', success: false })
        }
        this.pending.clear()
        this.worker?.terminate()
        this.worker = undefined
        this.initialization = undefined
      }
    }
  }

  initialize(): Promise<void> {
    this.ensureWorker()
    if (!this.initialization) {
      this.initialization = new Promise((resolve, reject) => {
        const id = crypto.randomUUID()
        const timer = window.setTimeout(() => {
          this.pending.delete(id)
          this.worker?.terminate()
          this.worker = undefined
          this.initialization = undefined
          reject(new Error('Python runtime initialization timed out. Please retry.'))
        }, 30000)
        this.pending.set(id, (result) => {
          window.clearTimeout(timer)
          result.success ? resolve() : reject(new Error(result.stderr))
        })
        this.worker?.postMessage({ id, type: 'init' })
      })
    }
    return this.initialization
  }

  run(code: string, timeoutMs = 8000): Promise<PythonResult> {
    return this.initialize().then(() => new Promise<PythonResult>((resolve) => {
      const id = crypto.randomUUID()
      let settled = false
      const finish = (result: PythonResult) => {
        if (settled) return
        settled = true
        window.clearTimeout(timer)
        resolve(result)
      }
      const timer = window.setTimeout(() => {
        finish({
          stdout: '',
          stderr: `Execution timed out after ${timeoutMs} ms. The Python worker was stopped.`,
          success: false,
        })
        this.pending.delete(id)
        this.worker?.terminate()
        this.worker = undefined
        this.initialization = undefined
      }, timeoutMs)
      this.pending.set(id, finish)
      this.worker?.postMessage({ id, type: 'run', code, timeoutMs })
    }))
  }

  reset() {
    this.worker?.terminate()
    this.worker = undefined
    this.initialization = undefined
  }
}

export const pythonService = new PythonService()
