import type { HoldingTrue, Context } from '../store'
import trapsData from '../data/traps.json'

/**
 * Evaluates a candidate T-sentence RHS (truth condition) using Davidson's criteria:
 * 1. Charity: Does it match holding-true observations?
 * 2. Lawlike: Does it avoid irrelevant conjuncts?
 * 3. Non-coextensionality: Does it avoid merely coextensional replacements?
 */
export function evaluateCandidate(rhs: string, obs: HoldingTrue[], worlds: Context[]) {
  const charity = calculateCharityScore(rhs, obs, worlds)
  const lawlike = calculateLawlikeScore(rhs)
  const nonCoextensional = calculateNonCoextensionalScore(rhs)

  return { lawlike, charity, nonCoextensional }
}

/**
 * CHARITY SCORE: How well does the RHS predict holding-true observations?
 * Compares the candidate truth condition against actual world facts and speaker attitudes.
 */
function calculateCharityScore(rhs: string, obs: HoldingTrue[], worlds: Context[]): number {
  if (obs.length === 0) return 0.5 // neutral if no data

  // Extract predicate from RHS (e.g., "rainingNear(x,t)" -> "rainingNear(speaker,time)")
  const predicatePattern = /(\w+)\s*\(/
  const match = rhs.match(predicatePattern)

  if (!match) {
    // If no recognizable predicate pattern, try direct worldFacts key matching
    return calculateDirectMatch(rhs, obs, worlds)
  }

  const predicateName = match[1]

  let correctPredictions = 0
  let totalObservations = 0

  for (const observation of obs) {
    const context = worlds.find(w => w.id === observation.contextId)
    if (!context) continue

    totalObservations++

    // Check if any worldFact key contains this predicate
    const relevantFact = Object.keys(context.worldFacts).find(key =>
      key.toLowerCase().includes(predicateName.toLowerCase())
    )
    // TODO: Replace the substring heuristic with structured predicate parsing so we avoid accidental matches.

    if (relevantFact) {
      const factValue = context.worldFacts[relevantFact]
      const predicted = Boolean(factValue)
      const observed = observation.holds

      if (predicted === observed) {
        correctPredictions++
      }
    }
  }

  if (totalObservations === 0) return 0.5

  return correctPredictions / totalObservations
}

/**
 * Try direct matching of RHS against worldFacts keys
 */
function calculateDirectMatch(rhs: string, obs: HoldingTrue[], worlds: Context[]): number {
  let correctPredictions = 0
  let totalObservations = 0

  for (const observation of obs) {
    const context = worlds.find(w => w.id === observation.contextId)
    if (!context) continue

    totalObservations++

    // Check for partial key match in worldFacts
    const relevantFact = Object.keys(context.worldFacts).find(key =>
      rhs.toLowerCase().includes(key.toLowerCase()) ||
      key.toLowerCase().includes(rhs.toLowerCase())
    )

    if (relevantFact) {
      const factValue = context.worldFacts[relevantFact]
      const predicted = Boolean(factValue)
      const observed = observation.holds

      if (predicted === observed) {
        correctPredictions++
      }
    } else {
      // No match found, could be a trap or wrong predicate
      // Conservative: assume mismatch
      if (!observation.holds) correctPredictions++ // Correctly predicts false
    }
  }

  if (totalObservations === 0) return 0.5

  return correctPredictions / totalObservations
}

/**
 * LAW-LIKE SCORE: Does the RHS avoid irrelevant conjuncts?
 * Davidson requires that T-sentences be interpretive, not accidental.
 * Penalize mathematical truths, tautologies, or irrelevant additions.
 */
function calculateLawlikeScore(rhs: string): number {
  const lowerRhs = rhs.toLowerCase()

  // Check for mathematical truth conjuncts (e.g., "∧ 2+2=4")
  const mathConjuncts = [
    /[∧&]\s*\d+\s*[+\-*\/]\s*\d+\s*=\s*\d+/,  // e.g., ∧ 2+2=4
    /[∧&].*\d+\s*=\s*\d+/,                      // e.g., ∧ 4=4
  ]

  for (const pattern of mathConjuncts) {
    if (pattern.test(rhs)) {
      return 0.15 // Strong violation
    }
  }

  // Check for obvious tautologies or irrelevant additions
  const tautologyPatterns = [
    /[∧&].*true/i,
    /[∧&].*(always|necessarily|trivially)/i,
  ]

  for (const pattern of tautologyPatterns) {
    if (pattern.test(rhs)) {
      return 0.25 // Moderate violation
    }
  }

  // Check for overly complex expressions that might hide irrelevancies
  const conjunctionCount = (rhs.match(/[∧&]/g) || []).length
  if (conjunctionCount > 2) {
    return 0.6 // Suspicious complexity
  }

  return 0.9 // Clean, law-like expression
}

/**
 * NON-COEXTENSIONAL SCORE: Does the RHS avoid merely coextensional replacements?
 * Davidson's restriction problem: "snow is white" ↔ "grass is green" is
 * coextensionally correct but not interpretive.
 */
function calculateNonCoextensionalScore(rhs: string): number {
  const lowerRhs = rhs.toLowerCase()

  // Check against known traps from traps.json
  for (const trap of trapsData) {
    if (trap.type === 'coextensional') {
      // Check if RHS contains the trap pattern
      const trapPhrase = trap.rhs.toLowerCase()
      if (lowerRhs.includes(trapPhrase)) {
        return 0.15 // Strong coextensional violation
      }
    }
  }

  // Check for classic examples from Davidson literature
  const coextensionalTraps = [
    /grass.*green/i,
    /cordate/i,
    /renate/i,
    /snow.*white/i,  // If used inappropriately
  ]

  for (const pattern of coextensionalTraps) {
    if (pattern.test(rhs)) {
      // Additional check: make sure it's not a legitimate use
      // (e.g., if we're actually interpreting "snow is white", it's OK)
      return 0.25 // Potential coextensional issue
    }
  }

  return 0.9 // Appears to be a legitimate, non-coextensional predicate
}
