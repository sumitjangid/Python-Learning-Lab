import type { Chapter } from '../../types/curriculum'

export function ChapterHeader({ chapter }: { chapter: Chapter }) {
  return (
    <header className="chapter-header">
      <div className="breadcrumb">Course / {chapter.comingLater ? 'Roadmap' : `Chapter ${chapter.number}`}</div>
      <span className="level-badge">{chapter.level ?? 'Coming later'}</span>
      <h1>{chapter.title}</h1>
      <p>{chapter.description}</p>
      <div className="chapter-meta">
        <span>Estimated time: {Math.round(chapter.estimatedMinutes / 60 * 10) / 10} hours</span>
        {chapter.prerequisites.length > 0 && <span>Prerequisites: {chapter.prerequisites.join(', ')}</span>}
      </div>
      {chapter.objectives.length > 0 && (
        <div className="objectives">
          <strong>Learning objectives</strong>
          <ul>{chapter.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
        </div>
      )}
    </header>
  )
}
