export type LearnerProgress = {
  completedLessons: string[]
  completedExercises: string[]
  drafts: Record<string, string>
  scratchpad: string
  theme: 'light' | 'dark'
  themePreferenceSet: boolean
}

const KEY = 'python-learning-lab-progress-v1'

export const defaultProgress: LearnerProgress = {
  completedLessons: [],
  completedExercises: [],
  drafts: {},
  scratchpad: '',
  theme: 'dark',
  themePreferenceSet: false,
}

export function loadProgress(): LearnerProgress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultProgress
    const saved = JSON.parse(raw) as Partial<LearnerProgress>
    return {
      ...defaultProgress,
      ...saved,
      theme: saved.themePreferenceSet ? saved.theme ?? defaultProgress.theme : defaultProgress.theme,
    }
  } catch {
    return defaultProgress
  }
}

export function saveProgress(progress: LearnerProgress) {
  localStorage.setItem(KEY, JSON.stringify(progress))
}
