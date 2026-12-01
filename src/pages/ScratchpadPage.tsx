import { useState } from 'react'
import { LoaderCircle, Play, RotateCcw, Trash2 } from 'lucide-react'
import { PythonEditor } from '../components/PythonEditor/PythonEditor'
import { pythonService, type PythonResult } from '../lib/python/pythonService'
import { useProgress } from '../hooks/useProgress'

const snippets: Record<string, string> = {
  Variables: 'name = "Ada"\nage = 36\nprint(name)\nprint(age)',
  Dictionary: 'order = {"id": "A-100", "status": "paid"}\nprint(order["id"])',
  List: 'items = ["python", "javascript", "typescript"]\nprint(items)\nprint(items[-1])',
  Function: 'def greet(name):\n    return f"Hello, {name}"\n\nprint(greet("Ada"))',
  Loop: 'for number in range(1, 4):\n    print(number)',
  'Try/except': 'try:\n    print(int("not-a-number"))\nexcept ValueError:\n    print("Invalid number")',
}

export function ScratchpadPage() {
  const { progress, setProgress } = useProgress()
  const [code, setCode] = useState(progress.scratchpad)
  const [output, setOutput] = useState<PythonResult>({ stdout: '', stderr: '', success: false })
  const [loading, setLoading] = useState(false)

  function updateCode(next: string) {
    setCode(next)
    setProgress((value) => ({ ...value, scratchpad: next }))
  }

  async function run() {
    setLoading(true)
    try { setOutput(await pythonService.run(code)) } catch (error) {
      setOutput({ stdout: '', stderr: error instanceof Error ? error.message : 'Python failed to initialize.', success: false })
    } finally { setLoading(false) }
  }

  return (
    <div className="page scratchpad">
      <header className="dashboard-header"><div><span className="eyebrow">Free practice</span><h1>Python Scratchpad</h1><p>Experiment freely. Your code is saved locally in this browser.</p></div></header>
      <div className="snippet-bar">
        {Object.entries(snippets).map(([name, snippet]) => <button type="button" key={name} onClick={() => updateCode(snippet)}>{name}</button>)}
      </div>
      <PythonEditor value={code} onChange={updateCode} height="420px" />
      <div className="exercise-actions">
        <button className="primary-button" type="button" onClick={run} disabled={loading}>
          {loading ? <LoaderCircle className="spin" size={17} /> : <Play size={17} />} {loading ? 'Running…' : 'Run code'}
        </button>
        <button className="secondary-button" type="button" onClick={() => updateCode('')}><RotateCcw size={16} /> Reset</button>
        <button className="secondary-button" type="button" onClick={() => setOutput({ stdout: '', stderr: '', success: false })}><Trash2 size={16} /> Clear output</button>
      </div>
      <div className="console-grid">
        <section><h4>stdout</h4><pre className="console">{output.stdout || 'No output yet.'}</pre></section>
        <section><h4>stderr / errors</h4><pre className="error-console">{output.stderr || 'No errors.'}</pre></section>
      </div>
    </div>
  )
}
