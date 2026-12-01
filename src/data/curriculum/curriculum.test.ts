import { describe, expect, it } from 'vitest'
import { course } from './index'

describe('progressive curriculum', () => {
  it('publishes the nine completed chapters and keeps the remaining roadmap unpublished', () => {
    const completed = course.chapters.filter((chapter) => chapter.number <= 9)
    const upcoming = course.chapters.filter((chapter) => chapter.number > 9)

    expect(completed).toHaveLength(9)
    expect(completed.every((chapter) => !chapter.comingLater)).toBe(true)
    expect(upcoming.length).toBeGreaterThan(0)
    expect(upcoming.every((chapter) => chapter.comingLater && chapter.exercises.length === 0)).toBe(true)
  })

  it('provides complete Advanced chapter content with composed OOP examples', () => {
    const chapter = course.chapters.find((item) => item.number === 9)

    expect(chapter?.level).toBe('Advanced')
    expect(chapter?.lessons).toHaveLength(3)
    expect(chapter?.exercises.length).toBeGreaterThanOrEqual(5)
    expect(chapter?.assessment).toBeDefined()
    expect(chapter?.exercises.every((exercise) => exercise.solutionCode.trim().length > 0)).toBe(true)
  })

  it('gives each completed Intermediate chapter lessons, exercises, solutions, and assessment content', () => {
    const intermediate = course.chapters.filter((chapter) => chapter.level === 'Intermediate')

    expect(intermediate).toHaveLength(4)
    for (const chapter of intermediate) {
      expect(chapter.lessons.length).toBeGreaterThanOrEqual(3)
      expect(chapter.exercises.length).toBeGreaterThanOrEqual(5)
      expect(chapter.interviewQuestions?.length).toBeGreaterThanOrEqual(2)
      expect(chapter.assessment).toBeDefined()
      for (const exercise of chapter.exercises) {
        expect(exercise.starterCode.trim()).not.toBe('')
        expect(exercise.expectedOutput.trim()).not.toBe('')
        expect(exercise.hint.trim()).not.toBe('')
        expect(exercise.solutionCode.trim()).not.toBe('')
      }
    }
  })
})
