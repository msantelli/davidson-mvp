import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useApp } from '../store'
import TSBuilder from '../components/TSBuilder'
import ScoreCard from '../components/ScoreCard'
import { evaluateCandidate } from '../domain/evaluate'

export default function Builder(){
  const { t } = useTranslation()
  const app = useApp()
  const [utteranceId, setUtteranceId] = useState(app.utterances[0]?.id ?? 'u1')
  // TODO: Ensure the store preloads utterances so this default never falls back to a hardcoded id.
  const [rhs, setRhs] = useState('rainingNear(speaker,time)')

  const utterance = app.utterances.find(u=>u.id===utteranceId)?.text ?? 'Llueve'

  // Evaluate the candidate RHS in real-time as user types
  const score = evaluateCandidate(rhs, app.holdings, app.contexts)
  // TODO: Gate evaluation when holdings/contexts are empty so we don't surface misleading neutral scores.

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">{t('builder')}</h2>
        <p className="text-sm opacity-70 mt-1">
          Construct a T-sentence and see how it scores on Davidson's criteria
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">{t('utterance')}</label>
        <select
          value={utteranceId}
          onChange={e=>setUtteranceId(e.target.value)}
          className="border rounded-lg p-2 w-full"
        >
          {app.utterances.map(u=>(<option key={u.id} value={u.id}>{u.text}</option>))}
        </select>
      </div>

      <TSBuilder
        utterance={utterance}
        rhs={rhs}
        onRhsChange={setRhs}
      />

      <div className="space-y-2">
        <div className="text-sm font-semibold">{t('score')}</div>
        <ScoreCard score={score} rhs={rhs} />
      </div>
    </div>
  )
}
