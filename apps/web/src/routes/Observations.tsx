import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useApp, HoldingTrue } from '../store'
import speakersSeed from '../data/speakers.json'
import utterancesSeed from '../data/utterances.json'
import contextsSeed from '../data/contexts.json'
import holdingsSeed from '../data/holdings.json'

export default function Observations(){
  const { t } = useTranslation()
  const app = useApp()
  const [utteranceId, setUtteranceId] = useState('u1')
  const [contextId, setContextId] = useState('c1')
  const [speakerId, setSpeakerId] = useState('s1')
  const [holds, setHolds] = useState(true)

  useEffect(()=>{
    // TODO: Replace direct mutation with a store initializer action so other views re-render when seeds load.
    if(app.speakers.length===0){
      app.speakers.push(...(speakersSeed as any))
      app.utterances.push(...(utterancesSeed as any))
      app.contexts.push(...(contextsSeed as any))
      app.holdings.push(...(holdingsSeed as any))
    }
  },[])

  const add = ()=>{
    // TODO: Polyfill crypto.randomUUID for older browsers before shipping widely.
    const o: HoldingTrue = { id: crypto.randomUUID(), speakerId, utteranceId, contextId, holds }
    app.addObservation(o)
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">{t('observations')}</h2>
      <div className="grid md:grid-cols-4 gap-3 items-end">
        <div>
          <label className="block text-xs opacity-70">{t('utterance')}</label>
          <select value={utteranceId} onChange={e=>setUtteranceId(e.target.value)} className="border rounded p-2 w-full">
            {app.utterances.map(u=>(<option key={u.id} value={u.id}>{u.text}</option>))}
          </select>
        </div>
        <div>
          <label className="block text-xs opacity-70">{t('context')}</label>
          <select value={contextId} onChange={e=>setContextId(e.target.value)} className="border rounded p-2 w-full">
            {app.contexts.map(c=>(<option key={c.id} value={c.id}>{c.location} / {new Date(c.timeISO).toLocaleString()}</option>))}
          </select>
        </div>
        <div>
          <label className="block text-xs opacity-70">Speaker</label>
          <select value={speakerId} onChange={e=>setSpeakerId(e.target.value)} className="border rounded p-2 w-full">
            {app.speakers.map(s=>(<option key={s.id} value={s.id}>{s.name}</option>))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <input id="holds" type="checkbox" checked={holds} onChange={e=>setHolds(e.target.checked)}/>
          <label htmlFor="holds" className="text-sm">{t('holds')}</label>
        </div>
      </div>
      <button onClick={add} className="px-3 py-2 rounded-lg border">{t('add_observation')}</button>

      <div className="mt-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th>Speaker</th><th>{t('utterance')}</th><th>{t('context')}</th><th>{t('holds')}</th>
            </tr>
          </thead>
          <tbody>
            {app.holdings.map(o=>{
              const s = app.speakers.find(x=>x.id===o.speakerId)
              const u = app.utterances.find(x=>x.id===o.utteranceId)
              const c = app.contexts.find(x=>x.id===o.contextId)
              // TODO: Handle missing joins instead of relying on non-null assertions when contexts/speakers are absent.
              return (
                <tr key={o.id} className="border-b">
                  <td>{s?.name}</td>
                  <td>{u?.text}</td>
                  <td>{c?.location} / {new Date(c!.timeISO).toLocaleString()}</td>
                  <td>{o.holds ? '✓' : '—'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
