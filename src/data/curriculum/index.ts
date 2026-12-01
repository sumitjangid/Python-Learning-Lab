import type { Course } from '../../types/curriculum'
import { chapter1 } from './chapter-01'
import { chapter2 } from './chapter-02'
import { chapter3 } from './chapter-03'
import { chapter4 } from './chapter-04'

type RoadmapChapter = {
  number: number
  title: string
  level: 'Intermediate' | 'Advanced' | 'Applied Engineering'
  description: string
  outcomes: string[]
}

export const roadmap: RoadmapChapter[] = [
  { number: 5, title: 'API pagination, retries, and rate limits', level: 'Intermediate', description: 'Build resilient HTTP integrations.', outcomes: ['Cursor and offset pagination', 'Backoff and retries', 'Rate-limit headers', 'Structured logging'] },
  { number: 6, title: 'Modules, packages, and project structure', level: 'Intermediate', description: 'Organize maintainable Python applications.', outcomes: ['Imports and modules', 'Virtual environments', 'Pyproject configuration', 'Typing basics'] },
  { number: 7, title: 'Data transformation and schema mapping', level: 'Intermediate', description: 'Transform nested external data safely.', outcomes: ['Mapping schemas', 'Pydantic or dataclasses', 'Transformation pipelines', 'Data quality reports'] },
  { number: 8, title: 'CSV and batch processing', level: 'Intermediate', description: 'Process files and batches reliably.', outcomes: ['CSV and encoding', 'Streaming large files', 'Checkpointing', 'Idempotent outputs'] },
  { number: 9, title: 'Object-oriented Python', level: 'Advanced', description: 'Model domain behavior with classes.', outcomes: ['Classes and protocols', 'Composition', 'Dataclasses', 'SOLID principles'] },
  { number: 10, title: 'Testing, debugging, and code quality', level: 'Advanced', description: 'Engineer verifiable and diagnosable systems.', outcomes: ['Pytest', 'Fixtures and mocking', 'Debugging', 'Coverage and linting'] },
  { number: 11, title: 'Asynchronous Python', level: 'Advanced', description: 'Build concurrent network workloads.', outcomes: ['asyncio', 'awaitables', 'async HTTP', 'Cancellation and backpressure'] },
  { number: 12, title: 'SQL and database interaction', level: 'Advanced', description: 'Connect applications to relational data.', outcomes: ['SQL joins', 'Transactions', 'SQLAlchemy', 'Migration concepts'] },
  { number: 13, title: 'CLI and automation engineering', level: 'Applied Engineering', description: 'Package production-ready developer tools.', outcomes: ['argparse and Typer', 'Configuration', 'Logging', 'Executable distribution'] },
  { number: 14, title: 'Web APIs and service design', level: 'Applied Engineering', description: 'Build and secure HTTP services.', outcomes: ['FastAPI', 'Dependency injection', 'Authentication', 'OpenAPI'] },
  { number: 15, title: 'Webhooks and event-driven systems', level: 'Applied Engineering', description: 'Process external events safely.', outcomes: ['Webhook signatures', 'Retries and dedupe', 'Queues', 'Dead-letter workflows'] },
  { number: 16, title: 'Privacy, security, and secure handling', level: 'Applied Engineering', description: 'Protect data through the full lifecycle.', outcomes: ['Consent', 'Secrets management', 'PII minimization', 'Secure identifiers'] },
  { number: 17, title: 'Observability and reliability', level: 'Applied Engineering', description: 'Operate services predictably.', outcomes: ['Metrics and traces', 'Health checks', 'Failure budgets', 'Incident runbooks'] },
  { number: 18, title: 'Capstone: production Python platform', level: 'Applied Engineering', description: 'Combine APIs, validation, persistence, and reporting.', outcomes: ['Architecture', 'Testing', 'Deployment', 'Demonstration'] },
]

export const course: Course = {
  title: 'Python Learning Lab',
  chapters: [
    chapter1,
    chapter2,
    chapter3,
    chapter4,
    ...roadmap.map((item) => ({
      id: `chapter-${String(item.number).padStart(2, '0')}`,
      number: item.number,
      title: item.title,
      level: item.level,
      estimatedMinutes: 120,
      description: item.description,
      objectives: item.outcomes,
      prerequisites: item.number <= 8 ? ['Complete the preceding beginner/intermediate chapters'] : ['Complete the preceding Python engineering chapters'],
      lessons: [],
      exercises: [],
      comingLater: true,
    })),
  ],
}
