export type LearnerProgress = {
  completedLessons: string[]
  completedExercises: string[]
  drafts: Record<string, string>
  scratchpad: string
  theme: 'light' | 'dark'
}

const KEY = 'python-learning-lab-progress-v1'

export const defaultProgress: LearnerProgress = {
  completedLessons: [],
  completedExercises: [],
  drafts: {},
  scratchpad: '',
  theme: 'light',
}

export function loadProgress(): LearnerProgress {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...defaultProgress, ...JSON.parse(raw) } : defaultProgress
  } catch {
    return defaultProgress
  }
}

export function saveProgress(progress: LearnerProgress) {
  localStorage.setItem(KEY, JSON.stringify(progress))
}
