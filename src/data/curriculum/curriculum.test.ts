import { describe, expect, it } from 'vitest'
import { course } from './index'

describe('progressive curriculum', () => {
  it('publishes all eighteen chapters with no remaining placeholders', () => {
    expect(course.chapters).toHaveLength(18)
    expect(course.chapters.map((chapter) => chapter.number)).toEqual(
      Array.from({ length: 18 }, (_, index) => index + 1),
    )
    expect(course.chapters.every((chapter) => !chapter.comingLater)).toBe(true)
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

  it('fully authors every newly published Advanced and Applied Engineering chapter', () => {
    const advanced = course.chapters.filter((chapter) => chapter.number >= 10)
    const exerciseIds = new Set<string>()

    expect(advanced).toHaveLength(9)
    for (const chapter of advanced) {
      expect(chapter.lessons).toHaveLength(3)
      expect(chapter.exercises.length).toBeGreaterThanOrEqual(5)
      expect(chapter.interviewQuestions?.length).toBeGreaterThanOrEqual(2)
      expect(chapter.assessment).toBeDefined()
      expect(chapter.lessons.every((lesson) => lesson.blocks.length >= 2)).toBe(true)
      for (const exercise of chapter.exercises) {
        expect(exerciseIds.has(exercise.id)).toBe(false)
        exerciseIds.add(exercise.id)
        expect(exercise.starterCode.trim()).not.toBe('')
        expect(exercise.expectedOutput.trim()).not.toBe('')
        expect(exercise.hint.trim()).not.toBe('')
        expect(exercise.solutionCode.trim()).not.toBe('')
      }
    }
  })
})
