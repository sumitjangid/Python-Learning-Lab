import { beforeEach, describe, expect, it } from 'vitest'
import { defaultProgress, loadProgress, saveProgress } from './progress'

describe('progress persistence', () => {
  beforeEach(() => localStorage.clear())

  it('returns defaults when no saved data exists', () => {
    expect(loadProgress()).toEqual(defaultProgress)
    expect(loadProgress().theme).toBe('dark')
  })

  it('saves and restores progress', () => {
    const value = {
      ...defaultProgress,
      completedLessons: ['python-vs-js'],
      drafts: { 'create-order': 'print("draft")' },
      scratchpad: 'print("hello")',
    }
    saveProgress(value)
    expect(loadProgress()).toEqual(value)
  })

  it('migrates the former implicit light default to dark without discarding progress', () => {
    localStorage.setItem('python-learning-lab-progress-v1', JSON.stringify({
      ...defaultProgress,
      completedLessons: ['python-vs-js'],
      theme: 'light',
      themePreferenceSet: false,
    }))

    expect(loadProgress()).toMatchObject({
      completedLessons: ['python-vs-js'],
      theme: 'dark',
    })
  })

  it('keeps a learner-selected light theme', () => {
    const value = { ...defaultProgress, theme: 'light' as const, themePreferenceSet: true }
    saveProgress(value)

    expect(loadProgress().theme).toBe('light')
  })
})
