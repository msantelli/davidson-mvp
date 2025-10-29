import { useState } from 'react'

export default function TSBuilder({ utterance }:{ utterance:string }){
  const [rhs, setRhs] = useState('rainingNear(x,t)')
  return (
    <div className="space-y-3">
      <div className="text-sm opacity-70">Construí una T-oración candidata</div>
      <div className="p-3 rounded-xl bg-gray-50">
        <code>‘{utterance}’ es verdadera ↔ {rhs}</code>
      </div>
      <input
        className="w-full border rounded-lg p-2"
        value={rhs}
        onChange={(e)=>setRhs(e.target.value)}
        placeholder="p.ej. rainingNear(x,t)"
      />
    </div>
  )
}
