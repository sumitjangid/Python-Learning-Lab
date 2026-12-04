export type TextBlock = {
  type: 'markdown'
  content: string
}

export type CodeBlock = {
  type: 'code'
  code: string
  language?: 'python' | 'javascript' | 'text'
  title?: string
  expectedOutput?: string
  packages?: string[]
}

export type LessonSection = {
  id: string
  title: string
  blocks: Array<TextBlock | CodeBlock>
}

export type InterviewQuestion = {
  question: string
  answer: string
}

export type ChapterAssessment = {
  title: string
  instructions: string
  starterCode: string
  expectedOutput: string
  solutionCode: string
  packages?: string[]
}

export type Exercise = {
  id: string
  title: string
  instructions: string
  starterCode: string
  expectedOutput: string
  hint: string
  solutionCode: string
  estimatedMinutes: number
  validate?: 'stdout' | 'custom'
  customValidatorId?: string
  explanation?: string
  packages?: string[]
}

export type Chapter = {
  id: string
  number: number
  title: string
  estimatedMinutes: number
  description: string
  objectives: string[]
  prerequisites: string[]
  lessons: LessonSection[]
  exercises: Exercise[]
  comingLater?: boolean
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Applied Engineering'
  interviewQuestions?: InterviewQuestion[]
  assessment?: ChapterAssessment
}

export type Course = {
  title: string
  chapters: Chapter[]
}
