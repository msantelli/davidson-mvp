import { useTranslation } from 'react-i18next'
import { TTheoryConversationTurn, TTheoryParticipant } from '../../domain/tTheory'

type ConversationTimelineProps = {
  turns: TTheoryConversationTurn[];
  participants: TTheoryParticipant[];
  currentIndex: number;
  onSelect?: (index: number) => void;
}

const statusClasses: Record<'past' | 'active' | 'future', string> = {
  past: 'border-slate-200 bg-white',
  active: 'border-blue-500 bg-blue-50 shadow-md',
  future: 'border-slate-100 bg-slate-50 opacity-80'
}

const statusBadge: Record<'past' | 'active' | 'future', string> = {
  past: 'bg-slate-200 text-slate-700',
  active: 'bg-blue-600 text-white',
  future: 'bg-slate-300 text-slate-700'
}

export function ConversationTimeline({
  turns,
  participants,
  currentIndex,
  onSelect
}: ConversationTimelineProps) {
  const { t } = useTranslation()
  const nameFor = (id: string) => participants.find((p) => p.id === id)?.name ?? id

  return (
    <div className="space-y-3">
      {turns.map((turn, index) => {
        const status: 'past' | 'active' | 'future' =
          index < currentIndex ? 'past' : index === currentIndex ? 'active' : 'future'
        const badgeClass = statusBadge[status]
        const cardClass = statusClasses[status]
        const statusText =
          status === 'past'
            ? t('tTheoryLab.timeline.logged')
            : status === 'active'
              ? t('tTheoryLab.timeline.live')
              : t('tTheoryLab.timeline.pending')

        const isFuture = index > currentIndex
        return (
          <button
            key={turn.id}
            type="button"
            onClick={() => {
              if (!isFuture) {
                onSelect?.(index)
              }
            }}
            className={`w-full text-left border rounded-lg px-4 py-3 transition ${
              isFuture ? 'cursor-not-allowed' : 'hover:border-blue-400'
            } ${cardClass}`}
            disabled={isFuture}
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-wide mb-2">
              <span className={`px-2 py-0.5 rounded-full font-semibold ${badgeClass}`}>
                {statusText}
              </span>
              <span className="text-slate-500">
                {nameFor(turn.speakerId)} → {nameFor(turn.targetId)}
              </span>
            </div>
            <div className="font-semibold text-slate-900">{turn.utterance}</div>
            <div className="text-sm text-slate-600 mt-1">{turn.gloss}</div>
            {turn.annotation && (
              <div className="mt-2 text-xs text-slate-500 border-t border-dashed border-slate-200 pt-2">
                {turn.annotation}
              </div>
            )}
          </button>
        )
      })}
    </div>
  )
}

export default ConversationTimeline
