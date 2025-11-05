import {
  TTheoryConfidenceShift,
  TTheoryParticipant,
  TTheoryPerspective
} from '../../domain/tTheory'

type PerspectiveBoardProps = {
  perspectives: TTheoryPerspective[];
  participants: TTheoryParticipant[];
  shifts?: TTheoryConfidenceShift[];
}

const shiftKey = (interpreterId: string, subjectId: string, hypothesisId: string) =>
  `${interpreterId}::${subjectId}::${hypothesisId}`

const confidenceLabel = (confidence: number) => `${Math.round(confidence * 100)}%`

const shiftBadge = (shift: TTheoryConfidenceShift) => {
  if (shift.isNew) {
    return { label: 'New', className: 'bg-emerald-600 text-white' }
  }
  if (shift.delta > 0.001) {
    return { label: `+${Math.round(shift.delta * 100)}%`, className: 'bg-emerald-100 text-emerald-700' }
  }
  if (shift.delta < -0.001) {
    return { label: `${Math.round(shift.delta * 100)}%`, className: 'bg-amber-100 text-amber-700' }
  }
  return null
}

export function PerspectiveBoard({ perspectives, participants, shifts }: PerspectiveBoardProps) {
  const participantName = (id: string) => participants.find((p) => p.id === id)?.name ?? id
  const participantDescription = (id: string) => participants.find((p) => p.id === id)?.description

  const shiftMap = new Map<string, TTheoryConfidenceShift>()
  shifts?.forEach((shift) => {
    shiftMap.set(shiftKey(shift.interpreterId, shift.subjectId, shift.hypothesisId), shift)
  })

  if (!perspectives.length) {
    return (
      <div className="border border-dashed border-slate-200 rounded-lg p-6 text-center text-slate-500 text-sm">
        No hypotheses loaded yet. Advance the exchange to see the theories evolve.
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {perspectives.map((perspective) => (
        <div key={`${perspective.interpreterId}-${perspective.subjectId}`} className="border rounded-lg p-4 bg-white shadow-sm">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <div className="text-xs uppercase tracking-wide text-slate-500">
                {participantName(perspective.interpreterId)} on {participantName(perspective.subjectId)}
              </div>
              {participantDescription(perspective.subjectId) && (
                <div className="text-xs text-slate-400">{participantDescription(perspective.subjectId)}</div>
              )}
            </div>
            <div className="text-xs text-slate-400">
              {perspective.hypotheses.length} hypothesis{perspective.hypotheses.length === 1 ? '' : 'es'}
            </div>
          </div>

          <div className="space-y-3">
            {perspective.hypotheses.map((hypothesis) => {
              const shift = shiftMap.get(shiftKey(perspective.interpreterId, perspective.subjectId, hypothesis.id))
              const badge = shift ? shiftBadge(shift) : null
              const cardTone = shift
                ? shift.isNew || shift.delta > 0.001
                  ? 'border-emerald-200 bg-emerald-50'
                  : shift.delta < -0.001
                    ? 'border-amber-200 bg-amber-50'
                    : 'border-slate-200'
                : 'border-slate-200'

              return (
                <div
                  key={hypothesis.id}
                  className={`border rounded-md p-3 bg-white/90 ${cardTone}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold text-slate-900">{hypothesis.sentence}</div>
                    <div className="flex items-center gap-2">
                      <div className="text-xs text-slate-600">{confidenceLabel(hypothesis.confidence)}</div>
                      {badge && (
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${badge.className}`}>
                          {badge.label}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-slate-600 mt-2">{hypothesis.truthCondition}</div>
                  {hypothesis.justification && (
                    <div className="text-xs text-slate-500 mt-2 border-t border-dashed border-slate-200 pt-2">
                      {hypothesis.justification}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export default PerspectiveBoard
