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
  const utterance = app.utterances.find(u=>u.id===utteranceId)?.text ?? 'Llueve'
  const score = evaluateCandidate('rainingNear(x,t)', app.holdings, app.contexts)

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">{t('builder')}</h2>
      <div>
        <label className="block text-xs opacity-70">{t('utterance')}</label>
        <select value={utteranceId} onChange={e=>setUtteranceId(e.target.value)} className="border rounded p-2">
          {app.utterances.map(u=>(<option key={u.id} value={u.id}>{u.text}</option>))}
        </select>
      </div>
      <TSBuilder utterance={utterance} />
      <div className="space-y-2">
        <div className="text-sm opacity-70">{t('score')}</div>
        <ScoreCard score={score} />
      </div>
    </div>
  )
}
