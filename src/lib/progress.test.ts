import { beforeEach, describe, expect, it } from 'vitest'
import { defaultProgress, loadProgress, saveProgress } from './progress'

describe('progress persistence', () => {
  beforeEach(() => localStorage.clear())

  it('returns defaults when no saved data exists', () => {
    expect(loadProgress()).toEqual(defaultProgress)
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
})
