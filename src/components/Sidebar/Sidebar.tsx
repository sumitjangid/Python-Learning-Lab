import { BookOpen, Moon, RotateCcw, Sun, Terminal, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { course } from '../../data/curriculum'
import type { LearnerProgress } from '../../lib/progress'

type Props = {
  open: boolean
  onClose: () => void
  progress: LearnerProgress
  setProgress: React.Dispatch<React.SetStateAction<LearnerProgress>>
}

export function Sidebar({ open, onClose, progress, setProgress }: Props) {
  const completed = progress.completedLessons.length + progress.completedExercises.length
  const available = course.chapters.reduce((sum, chapter) => sum + (chapter.comingLater ? 0 : chapter.lessons.length + chapter.exercises.length), 0)
  const percentage = available ? Math.round((completed / available) * 100) : 0

  function resetProgress() {
    if (window.confirm('Reset all learning progress and saved drafts?')) {
      setProgress({ completedLessons: [], completedExercises: [], drafts: {}, scratchpad: '', theme: progress.theme, themePreferenceSet: progress.themePreferenceSet })
    }
  }

  return (
    <>
      {open && <button className="drawer-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-icon"><Terminal size={18} /></div>
          <NavLink to="/" onClick={onClose}>Python Learning Lab</NavLink>
          <button className="drawer-close" type="button" aria-label="Close navigation" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="progress-card">
          <div className="progress-label"><span>Course progress</span><strong>{percentage}%</strong></div>
          <div className="progress-track"><div style={{ width: `${percentage}%` }} /></div>
        </div>
        <nav className="chapter-nav" aria-label="Course chapters">
          {course.chapters.map((chapter) => {
            const done = chapter.lessons.length > 0 && chapter.lessons.every((lesson) => progress.completedLessons.includes(lesson.id))
            return (
              <NavLink
                key={chapter.id}
                to={chapter.comingLater ? '#' : `/chapters/${chapter.id}`}
                className={({ isActive }) => `chapter-link ${isActive ? 'active' : ''} ${chapter.comingLater ? 'coming' : ''}`}
                onClick={(event) => chapter.comingLater && event.preventDefault()}
              >
                <span className="chapter-number">{done ? '✓' : String(chapter.number).padStart(2, '0')}</span>
                <span><span className="chapter-name">{chapter.title}</span>{chapter.comingLater && <small>Coming later</small>}</span>
              </NavLink>
            )
          })}
          <NavLink to="/scratchpad" className="scratch-link" onClick={onClose}>
            <BookOpen size={17} /> Python Scratchpad
          </NavLink>
        </nav>
        <div className="sidebar-actions">
          <button type="button" aria-label="Toggle theme" onClick={() => setProgress((value) => ({
            ...value,
            theme: value.theme === 'light' ? 'dark' : 'light',
            themePreferenceSet: true,
          }))}>
            {progress.theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}<span>{progress.theme === 'light' ? 'Dark' : 'Light'} theme</span>
          </button>
          <button type="button" onClick={resetProgress}><RotateCcw size={17} /><span>Reset progress</span></button>
        </div>
      </aside>
    </>
  )
}
