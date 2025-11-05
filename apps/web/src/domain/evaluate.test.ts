import { describe, it, expect } from 'vitest'
import { evaluateCandidate } from './evaluate'
import type { HoldingTrue, Context } from '../store'

describe('evaluateCandidate', () => {
  const mockContexts: Context[] = [
    {
      id: 'c1',
      location: 'Madrid',
      timeISO: '2024-01-15T10:00:00Z',
      worldFacts: {
        rainingNear: true,
        temperature: 12
      }
    },
    {
      id: 'c2',
      location: 'Barcelona',
      timeISO: '2024-01-15T14:00:00Z',
      worldFacts: {
        rainingNear: false,
        temperature: 18
      }
    },
    {
      id: 'c3',
      location: 'Valencia',
      timeISO: '2024-01-15T16:00:00Z',
      worldFacts: {
        rainingNear: true,
        temperature: 15
      }
    }
  ]

  describe('Charity Score', () => {
    it('should score high when RHS matches holding-true observations', () => {
      const observations: HoldingTrue[] = [
        { id: 'h1', speakerId: 's1', utteranceId: 'u1', contextId: 'c1', holds: true },
        { id: 'h2', speakerId: 's1', utteranceId: 'u1', contextId: 'c2', holds: false },
        { id: 'h3', speakerId: 's1', utteranceId: 'u1', contextId: 'c3', holds: true }
      ]

      const result = evaluateCandidate('rainingNear(speaker,time)', observations, mockContexts)

      // Should match all 3 observations correctly (rain in c1 & c3, no rain in c2)
      expect(result.charity).toBe(1.0)
    })

    it('should score low when RHS mismatches observations', () => {
      const observations: HoldingTrue[] = [
        { id: 'h1', speakerId: 's1', utteranceId: 'u1', contextId: 'c1', holds: false }, // Wrong: it IS raining
        { id: 'h2', speakerId: 's1', utteranceId: 'u1', contextId: 'c2', holds: true }   // Wrong: it's NOT raining
      ]

      const result = evaluateCandidate('rainingNear(speaker,time)', observations, mockContexts)

      // Should get 0/2 correct
      expect(result.charity).toBe(0)
    })

    it('should return neutral score (0.5) when no observations exist', () => {
      const result = evaluateCandidate('rainingNear(speaker,time)', [], mockContexts)

      expect(result.charity).toBe(0.5)
    })
  })

  describe('Law-like Score', () => {
    it('should score high for clean predicates without irrelevant conjuncts', () => {
      const result = evaluateCandidate('rainingNear(speaker,time)', [], mockContexts)

      expect(result.lawlike).toBe(0.9)
    })

    it('should penalize mathematical truth conjuncts', () => {
      const result = evaluateCandidate('rainingNear(speaker,time) ∧ 2+2=4', [], mockContexts)

      expect(result.lawlike).toBe(0.15) // Strong violation
    })

    it('should penalize tautologies', () => {
      const result = evaluateCandidate('rainingNear(speaker,time) ∧ true', [], mockContexts)

      expect(result.lawlike).toBe(0.25) // Moderate violation
    })

    it('should be suspicious of overly complex expressions', () => {
      const result = evaluateCandidate('p(x) ∧ q(y) ∧ r(z) ∧ s(w)', [], mockContexts)

      expect(result.lawlike).toBe(0.6)
    })
  })

  describe('Non-Coextensional Score', () => {
    it('should score high for legitimate predicates', () => {
      const result = evaluateCandidate('rainingNear(speaker,time)', [], mockContexts)

      expect(result.nonCoextensional).toBe(0.9)
    })

    it('should detect grass/green coextensional trap', () => {
      const result = evaluateCandidate('grass is green', [], mockContexts)

      expect(result.nonCoextensional).toBeLessThan(0.5)
    })

    it('should detect cordate/renate coextensional issues', () => {
      const result = evaluateCandidate('cordate(x)', [], mockContexts)

      expect(result.nonCoextensional).toBeLessThan(0.5)
    })
  })

  describe('Integration - Complete T-sentence Evaluation', () => {
    it('should give high scores to good interpretive T-sentences', () => {
      const observations: HoldingTrue[] = [
        { id: 'h1', speakerId: 's1', utteranceId: 'u1', contextId: 'c1', holds: true },
        { id: 'h2', speakerId: 's1', utteranceId: 'u1', contextId: 'c2', holds: false }
      ]

      const result = evaluateCandidate('rainingNear(speaker,time)', observations, mockContexts)

      expect(result.charity).toBeGreaterThanOrEqual(0.8)
      expect(result.lawlike).toBeGreaterThanOrEqual(0.8)
      expect(result.nonCoextensional).toBeGreaterThanOrEqual(0.8)
    })

    it('should penalize bad T-sentences on multiple criteria', () => {
      const observations: HoldingTrue[] = [
        { id: 'h1', speakerId: 's1', utteranceId: 'u1', contextId: 'c1', holds: true }
      ]

      // Bad: coextensional + mathematical truth conjunct
      const result = evaluateCandidate('grass is green ∧ 2+2=4', observations, mockContexts)

      expect(result.lawlike).toBeLessThan(0.3)
      expect(result.nonCoextensional).toBeLessThan(0.5)
    })
  })

  describe('Direct Match Fallback', () => {
    it('should handle RHS without function notation', () => {
      const observations: HoldingTrue[] = [
        { id: 'h1', speakerId: 's1', utteranceId: 'u1', contextId: 'c1', holds: true }
      ]

      const result = evaluateCandidate('raining', observations, mockContexts)

      // Should try to match 'raining' against worldFacts keys
      expect(result.charity).toBeGreaterThanOrEqual(0)
      expect(result.charity).toBeLessThanOrEqual(1)
    })
  })
})
