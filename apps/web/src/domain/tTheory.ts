export type TTheoryParticipant = {
  id: string;
  name: string;
  description?: string;
  community?: string;
}

export type TTheoryHypothesis = {
  id: string;
  sentence: string;
  truthCondition: string;
  confidence: number;
  justification?: string;
}

export type TTheoryPerspective = {
  interpreterId: string;
  subjectId: string;
  hypotheses: TTheoryHypothesis[];
}

export type TTheoryTurnAdjustment = {
  interpreterId: string;
  subjectId: string;
  hypothesis: TTheoryHypothesis;
}

export type TTheoryConversationTurn = {
  id: string;
  speakerId: string;
  utterance: string;
  gloss: string;
  targetId: string;
  adjustments: TTheoryTurnAdjustment[];
  annotation?: string;
}

export type TTheoryScenario = {
  id: string;
  name: string;
  description: string;
  participants: TTheoryParticipant[];
  seedPerspectives: TTheoryPerspective[];
  turns: TTheoryConversationTurn[];
}

const keyForHypothesis = (interpreterId: string, subjectId: string, hypothesisId: string) =>
  `${interpreterId}::${subjectId}::${hypothesisId}`

export const clonePerspectives = (perspectives: TTheoryPerspective[]): TTheoryPerspective[] => {
  return perspectives.map((perspective) => ({
    ...perspective,
    hypotheses: perspective.hypotheses.map((hypothesis) => ({ ...hypothesis }))
  }))
}

export const applyTurnAdjustments = (
  perspectives: TTheoryPerspective[],
  adjustments: TTheoryTurnAdjustment[]
): TTheoryPerspective[] => {
  if (!adjustments.length) {
    return clonePerspectives(perspectives)
  }

  const next = clonePerspectives(perspectives)

  adjustments.forEach((adjustment) => {
    const { interpreterId, subjectId, hypothesis } = adjustment
    let perspective = next.find((p) => p.interpreterId === interpreterId && p.subjectId === subjectId)

    if (!perspective) {
      perspective = { interpreterId, subjectId, hypotheses: [] }
      next.push(perspective)
    }

    const clampedConfidence = Math.max(0, Math.min(1, hypothesis.confidence))
    const hypothesisEntry = { ...hypothesis, confidence: clampedConfidence }
    const existingIdx = perspective.hypotheses.findIndex((h) => h.id === hypothesis.id)

    if (existingIdx >= 0) {
      perspective.hypotheses[existingIdx] = hypothesisEntry
    } else {
      perspective.hypotheses.push(hypothesisEntry)
    }
  })

  return next
}

export type TTheoryConfidenceShift = {
  interpreterId: string;
  subjectId: string;
  hypothesisId: string;
  previousConfidence?: number;
  currentConfidence: number;
  delta: number;
  isNew: boolean;
  hypothesis: TTheoryHypothesis;
}

export const deriveConfidenceShifts = (
  previous: TTheoryPerspective[],
  current: TTheoryPerspective[]
): TTheoryConfidenceShift[] => {
  const previousMap = new Map<string, TTheoryHypothesis>()
  previous.forEach((perspective) => {
    perspective.hypotheses.forEach((hypothesis) => {
      previousMap.set(keyForHypothesis(perspective.interpreterId, perspective.subjectId, hypothesis.id), hypothesis)
    })
  })

  const shifts: TTheoryConfidenceShift[] = []
  current.forEach((perspective) => {
    perspective.hypotheses.forEach((hypothesis) => {
      const mapKey = keyForHypothesis(perspective.interpreterId, perspective.subjectId, hypothesis.id)
      const previousHypothesis = previousMap.get(mapKey)
      const previousConfidence = previousHypothesis?.confidence
      const delta = previousConfidence !== undefined ? hypothesis.confidence - previousConfidence : hypothesis.confidence
      shifts.push({
        interpreterId: perspective.interpreterId,
        subjectId: perspective.subjectId,
        hypothesisId: hypothesis.id,
        previousConfidence,
        currentConfidence: hypothesis.confidence,
        delta,
        isNew: previousHypothesis === undefined,
        hypothesis
      })
    })
  })

  return shifts
}
