import type { Chapter, Exercise, LessonSection } from '../../types/curriculum'

type LessonContent = {
  id: string
  title: string
  explanation: string
  exampleTitle: string
  code: string
  expectedOutput: string
  packages?: string[]
}

type ExerciseContent = Omit<Exercise, 'estimatedMinutes'> & {
  estimatedMinutes?: number
}

type ChapterContent = Omit<Chapter, 'lessons' | 'exercises'> & {
  lessons: LessonContent[]
  exercises: ExerciseContent[]
}

export function createChapter({ lessons, exercises, ...chapter }: ChapterContent): Chapter {
  const lessonSections: LessonSection[] = lessons.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    blocks: [
      { type: 'markdown', content: lesson.explanation },
      {
        type: 'code',
        title: lesson.exampleTitle,
        language: 'python',
        code: lesson.code,
        expectedOutput: lesson.expectedOutput,
        packages: lesson.packages,
      },
    ],
  }))

  const chapterExercises: Exercise[] = exercises.map((exercise) => ({
    ...exercise,
    estimatedMinutes: exercise.estimatedMinutes ?? 10,
  }))

  return { ...chapter, lessons: lessonSections, exercises: chapterExercises }
}
