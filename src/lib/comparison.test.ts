import { describe, expect, it } from 'vitest'
import { compareOutput, normalizeOutput } from './comparison'

describe('output comparison', () => {
  it('normalizes line endings and trailing whitespace', () => {
    expect(normalizeOutput('Ada\r\npaid  \r\n')).toBe('Ada\npaid')
  })

  it('matches equivalent output with harmless trailing whitespace', () => {
    expect(compareOutput('Ada\npaid\n', 'Ada\npaid')).toBe(true)
  })

  it('does not match incorrect output', () => {
    expect(compareOutput('Ada\npending', 'Ada\npaid')).toBe(false)
  })
})
