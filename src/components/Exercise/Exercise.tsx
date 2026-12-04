import { useEffect, useState } from 'react'
import { CheckCircle2, Lightbulb, RotateCcw, Play, Eye, EyeOff, LoaderCircle } from 'lucide-react'
import type { Exercise as ExerciseType } from '../../types/curriculum'
import { compareOutput } from '../../lib/comparison'
import { pythonService, type PythonResult } from '../../lib/python/pythonService'
import { useProgress } from '../../hooks/useProgress'
import { PythonEditor } from '../PythonEditor/PythonEditor'

export function Exercise({ exercise }: { exercise: ExerciseType }) {
  const { progress, setProgress } = useProgress()
  const [code, setCode] = useState(progress.drafts[exercise.id] ?? exercise.starterCode)
  const [output, setOutput] = useState<PythonResult>({ stdout: '', stderr: '', success: false })
  const [loading, setLoading] = useState(false)
  const [hintOpen, setHintOpen] = useState(false)
  const [solutionOpen, setSolutionOpen] = useState(false)
  const [resultMessage, setResultMessage] = useState('')

  useEffect(() => {
    setProgress((value) => ({ ...value, drafts: { ...value.drafts, [exercise.id]: code } }))
  }, [code, exercise.id, setProgress])

  const isComplete = progress.completedExercises.includes(exercise.id)

  async function run() {
    setLoading(true)
    setResultMessage('')
    try {
      const result = await pythonService.run(code, 8000, exercise.packages)
      setOutput(result)
      if (result.success) {
        const passed = compareOutput(result.stdout, exercise.expectedOutput)
        setResultMessage(passed ? 'Passed: your output matches the expected output.' : 'Not quite yet: run the code, then compare the mismatch with the expected output.')
      } else {
        setResultMessage('The code did not finish successfully. Review the error below.')
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not initialize Python.'
      setOutput({ stdout: '', stderr: message, success: false })
      setResultMessage(message)
    } finally {
      setLoading(false)
    }
  }

  function markComplete() {
    if (!compareOutput(output.stdout, exercise.expectedOutput)) {
      setResultMessage('Completion requires matching output. Run the code and compare it first.')
      return
    }
    setProgress((value) => ({
      ...value,
      completedExercises: value.completedExercises.includes(exercise.id)
        ? value.completedExercises
        : [...value.completedExercises, exercise.id],
    }))
  }

  return (
    <article className="exercise-card" id={exercise.id}>
      <div className="exercise-header">
        <div>
          <span className="eyebrow">Exercise · {exercise.estimatedMinutes} min</span>
          <h3>{exercise.title}</h3>
        </div>
        {isComplete && <span className="complete-badge"><CheckCircle2 size={15} /> Complete</span>}
      </div>
      <p className="exercise-instructions">{exercise.instructions}</p>
      <PythonEditor value={code} onChange={setCode} />
      <div className="exercise-actions">
        <button className="primary-button" type="button" onClick={run} disabled={loading}>
          {loading ? <LoaderCircle className="spin" size={17} /> : <Play size={17} />}
          {loading ? 'Initializing / running…' : 'Run code'}
        </button>
        <button className="secondary-button" type="button" onClick={() => setCode(exercise.starterCode)}><RotateCcw size={16} /> Reset code</button>
        <button className="secondary-button" type="button" onClick={() => setHintOpen((open) => !open)}>
          <Lightbulb size={16} /> {hintOpen ? 'Hide hint' : 'Show hint'}
        </button>
        <button className="secondary-button" type="button" onClick={() => setSolutionOpen((open) => !open)}>
          {solutionOpen ? <EyeOff size={16} /> : <Eye size={16} />} {solutionOpen ? 'Hide solution' : 'Show solution'}
        </button>
      </div>
      {hintOpen && <div className="reveal-panel hint-panel"><strong>Hint</strong><p>{exercise.hint}</p></div>}
      {solutionOpen && (
        <div className="reveal-panel solution-panel">
          <strong>Reference solution</strong>
          <pre><code>{exercise.solutionCode}</code></pre>
          {exercise.explanation && <p>{exercise.explanation}</p>}
        </div>
      )}
      <div className="console-grid">
        <section>
          <h4>Output</h4>
          <pre className="console" aria-live="polite">{output.stdout || (loading ? 'Waiting for Python…' : 'No stdout yet.')}</pre>
          {output.stderr && <pre className="error-console" aria-label="Python error">{output.stderr}</pre>}
        </section>
        <section>
          <h4>Expected output</h4>
          <pre className="console">{exercise.expectedOutput}</pre>
        </section>
      </div>
      {resultMessage && <p className={`run-message ${output.success && compareOutput(output.stdout, exercise.expectedOutput) ? 'passed' : ''}`}>{resultMessage}</p>}
      <button className="complete-button" type="button" disabled={isComplete} onClick={markComplete}>
        <CheckCircle2 size={17} /> {isComplete ? 'Exercise complete' : 'Compare and mark complete'}
      </button>
    </article>
  )
}
