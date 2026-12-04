import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react'
import { course } from '../data/curriculum'
import { useProgress } from '../hooks/useProgress'

export function DashboardPage() {
  const { progress } = useProgress()
  const available = course.chapters.filter((chapter) => !chapter.comingLater)
  const availableItems = available.reduce((sum, chapter) => sum + chapter.lessons.length + chapter.exercises.length, 0)
  const done = progress.completedLessons.length + progress.completedExercises.length
  const percentage = availableItems ? Math.round(done / availableItems * 100) : 0
  const upcoming = course.chapters.filter((chapter) => chapter.comingLater)

  return (
    <div className="page dashboard">
      <header className="dashboard-header">
        <div>
          <span className="eyebrow">Learning dashboard</span>
          <h1>Continue learning Python</h1>
          <p>Practical chapters for JavaScript developers, with runnable examples and exercises.</p>
        </div>
        <div className="dashboard-progress"><strong>{percentage}%</strong><span>overall progress</span></div>
      </header>
      <section className="dashboard-section">
        <h2>Available chapters</h2>
        <div className="chapter-grid">
          {available.map((chapter) => {
            const completedLessons = chapter.lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length
            const chapterDone = chapter.lessons.length > 0 && completedLessons === chapter.lessons.length
            return (
              <Link className="chapter-card" to={`/chapters/${chapter.id}`} key={chapter.id}>
                <div className="chapter-card-top">
                  <span>Chapter {chapter.number}</span>
                  {chapterDone && <CheckCircle2 size={17} />}
                </div>
                <h3>{chapter.title}</h3>
                <p>{chapter.description}</p>
                <div className="chapter-card-footer">
                  <span><Clock size={15} /> {chapter.estimatedMinutes} min</span>
                  <span>{completedLessons}/{chapter.lessons.length} lessons <ArrowRight size={15} /></span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
      {upcoming.length > 0 && (
        <section className="dashboard-section">
          <h2>Curriculum roadmap</h2>
          <div className="roadmap-grid">
            {upcoming.map((chapter) => (
              <article className="roadmap-card" key={chapter.id}>
                <span>{chapter.level ?? 'Intermediate'} · Chapter {chapter.number}</span>
                <h3>{chapter.title}</h3>
                <p>{chapter.description}</p>
                <small>Coming later</small>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
