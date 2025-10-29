type Score = { lawlike:number; charity:number; nonCoextensional:number }
export default function ScoreCard({score}:{score:Score}){
  const pct = (n:number)=> Math.round(n*100)
  return (
    <div className="grid grid-cols-3 gap-3 text-sm">
      <div className="p-3 border rounded-xl">
        <div className="opacity-60">Ley-like</div>
        <div className="text-xl font-semibold">{pct(score.lawlike)}%</div>
      </div>
      <div className="p-3 border rounded-xl">
        <div className="opacity-60">Caridad</div>
        <div className="text-xl font-semibold">{pct(score.charity)}%</div>
      </div>
      <div className="p-3 border rounded-xl">
        <div className="opacity-60">No coextensionalidad</div>
        <div className="text-xl font-semibold">{pct(score.nonCoextensional)}%</div>
      </div>
    </div>
  )
}
