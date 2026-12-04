import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CheckCircle2, Copy, Play } from 'lucide-react'
import { course } from '../data/curriculum'
import { ChapterHeader } from '../components/ChapterHeader/ChapterHeader'
import { Exercise } from '../components/Exercise/Exercise'
import { pythonService, type PythonResult } from '../lib/python/pythonService'
import { useProgress } from '../hooks/useProgress'

function Markdown({ content }: { content: string }) {
  return (
    <div className="markdown">
      {content.split('\n\n').map((paragraph, index) => {
        if (paragraph.startsWith('### ')) return <h3 key={index}>{paragraph.slice(4)}</h3>
        if (paragraph.startsWith('|')) {
          const rows = paragraph.split('\n').filter(Boolean)
          const parse = (row: string) => row.split('|').slice(1, -1).map((cell) => cell.trim())
          return (
            <table key={index}>
              <thead><tr>{parse(rows[0]).map((cell, i) => <th key={i}>{cell}</th>)}</tr></thead>
              <tbody>{rows.slice(2).map((row, ri) => <tr key={ri}>{parse(row).map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>)}</tbody>
            </table>
          )
        }
        return <p key={index} dangerouslySetInnerHTML={{ __html: paragraph
          .replace(/`([^`]+)`/g, '<code>$1</code>')
          .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') }} />
      })}
    </div>
  )
}

export function ChapterPage() {
  const { chapterId } = useParams()
  const chapter = course.chapters.find((item) => item.id === chapterId)
  const { progress, setProgress } = useProgress()

  if (!chapter) return <div className="empty-state"><h1>Chapter not found</h1><Link to="/">Return to dashboard</Link></div>
  if (chapter.comingLater) {
    return (
      <div className="page">
        <ChapterHeader chapter={chapter} />
        <section className="roadmap-detail">
          <span className="eyebrow">Not yet published</span>
          <h2>Coming later</h2>
          <p>This chapter is part of the {chapter.level} roadmap and has not been authored yet.</p>
        </section>
      </div>
    )
  }

  function toggleLesson(id: string) {
    setProgress((value) => ({
      ...value,
      completedLessons: value.completedLessons.includes(id)
        ? value.completedLessons.filter((item) => item !== id)
        : [...value.completedLessons, id],
    }))
  }

  return (
    <div className="page">
      <ChapterHeader chapter={chapter} />
      {chapter.lessons.map((lesson) => (
        <section className="lesson-section" key={lesson.id}>
          <div className="lesson-heading">
            <h2>{lesson.title}</h2>
            <button type="button" className={progress.completedLessons.includes(lesson.id) ? 'lesson-complete' : 'lesson-action'} onClick={() => toggleLesson(lesson.id)}>
              <CheckCircle2 size={16} /> {progress.completedLessons.includes(lesson.id) ? 'Lesson complete' : 'Mark lesson complete'}
            </button>
          </div>
          {lesson.blocks.map((block, index) => {
            if (block.type === 'markdown') return <Markdown key={index} content={block.content} />
            return <CodeExample key={index} code={block.code} title={block.title} output={block.expectedOutput} packages={block.packages} />
          })}
        </section>
      ))}
      <section className="exercise-section">
        <h2>Practice exercises</h2>
        {chapter.exercises.map((exercise) => <Exercise key={exercise.id} exercise={exercise} />)}
      </section>
      {chapter.assessment && <Assessment assessment={chapter.assessment} chapterId={chapter.id} />}
      {chapter.interviewQuestions && (
        <section className="lesson-section">
          <h2>Interview preparation</h2>
          {chapter.interviewQuestions.map((item) => (
            <details className="interview-item" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>
          ))}
        </section>
      )}
    </div>
  )
}

function CodeExample({ code, title, output, packages }: { code: string; title?: string; output?: string; packages?: string[] }) {
  const [result, setResult] = useState<PythonResult>()
  const [loading, setLoading] = useState(false)

  async function run() {
    setLoading(true)
    try { setResult(await pythonService.run(code, 8000, packages)) } catch (error) {
      setResult({ stdout: '', stderr: error instanceof Error ? error.message : 'Python failed to initialize.', success: false })
    } finally { setLoading(false) }
  }

  return (
    <div className="code-example">
      {title && <div className="code-example-title"><strong>{title}</strong></div>}
      <pre><code>{code}</code></pre>
      <div className="code-example-actions">
        <button type="button" onClick={() => navigator.clipboard.writeText(code)}><Copy size={15} /> Copy</button>
        <button type="button" onClick={run} disabled={loading}><Play size={15} /> {loading ? 'Running…' : 'Run example'}</button>
      </div>
      {output && <div className="example-output"><span>Expected</span><pre>{output}</pre></div>}
      {result && <div className="example-output"><span>Actual</span><pre>{result.success ? result.stdout : result.stderr}</pre></div>}
    </div>
  )
}

function Assessment({ assessment, chapterId }: { assessment: NonNullable<import('../types/curriculum').Chapter['assessment']>; chapterId: string }) {
  return (
    <section className="lesson-section" id={`${chapterId}-assessment`}>
      <h2>Chapter assessment</h2>
      <p>{assessment.instructions}</p>
      <Exercise exercise={{
        id: `${chapterId}-assessment`,
        title: assessment.title,
        instructions: assessment.instructions,
        starterCode: assessment.starterCode,
        expectedOutput: assessment.expectedOutput,
        hint: 'Break the problem into one clear transformation at a time.',
        solutionCode: assessment.solutionCode,
        estimatedMinutes: 20,
        packages: assessment.packages,
      }} />
    </section>
  )
}
