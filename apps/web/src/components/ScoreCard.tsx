type Score = { lawlike:number; charity:number; nonCoextensional:number }

type ScoreCardProps = {
  score: Score
  rhs?: string
}

/**
 * Displays Davidson's three criteria for interpretive T-sentences with explanatory feedback
 */
export default function ScoreCard({ score, rhs }: ScoreCardProps) {
  const pct = (n:number)=> Math.round(n*100)

  const getScoreColor = (n: number) => {
    if (n >= 0.8) return 'text-green-700 bg-green-50 border-green-200'
    if (n >= 0.5) return 'text-yellow-700 bg-yellow-50 border-yellow-200'
    return 'text-red-700 bg-red-50 border-red-200'
  }

  const getFeedback = (criterion: 'lawlike' | 'charity' | 'nonCoextensional', value: number) => {
    if (criterion === 'lawlike') {
      if (value >= 0.8) return 'Good: No irrelevant conjuncts detected'
      if (value >= 0.5) return 'Warning: Expression may be overly complex'
      return 'Problem: Contains irrelevant additions (e.g., mathematical truths)'
    }
    if (criterion === 'charity') {
      if (value >= 0.8) return 'Excellent: Matches holding-true observations well'
      if (value >= 0.5) return 'Moderate: Some mismatches with observations'
      return 'Poor: Doesn\'t fit the holding-true data'
    }
    if (criterion === 'nonCoextensional') {
      if (value >= 0.8) return 'Good: Appears to be a proper predicate'
      if (value >= 0.5) return 'Warning: May be a suspicious substitution'
      return 'Problem: Detected coextensional trap (e.g., "grass is green")'
    }
    return ''
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`p-4 border-2 rounded-xl ${getScoreColor(score.lawlike)}`}>
          <div className="text-xs font-semibold uppercase opacity-70 mb-1">Law-like</div>
          <div className="text-3xl font-bold mb-2">{pct(score.lawlike)}%</div>
          <div className="text-xs opacity-80">{getFeedback('lawlike', score.lawlike)}</div>
        </div>

        <div className={`p-4 border-2 rounded-xl ${getScoreColor(score.charity)}`}>
          <div className="text-xs font-semibold uppercase opacity-70 mb-1">Charity</div>
          <div className="text-3xl font-bold mb-2">{pct(score.charity)}%</div>
          <div className="text-xs opacity-80">{getFeedback('charity', score.charity)}</div>
        </div>

        <div className={`p-4 border-2 rounded-xl ${getScoreColor(score.nonCoextensional)}`}>
          <div className="text-xs font-semibold uppercase opacity-70 mb-1">Non-Coextensional</div>
          <div className="text-3xl font-bold mb-2">{pct(score.nonCoextensional)}%</div>
          <div className="text-xs opacity-80">{getFeedback('nonCoextensional', score.nonCoextensional)}</div>
        </div>
      </div>

      <div className="text-xs opacity-60 p-3 bg-gray-50 rounded">
        <strong>Davidson's Restriction Problem:</strong> Not every T-sentence that's extensionally correct
        is interpretive. These three criteria help distinguish genuinely interpretive T-sentences from
        accidental or gerrymandered ones.
      </div>
    </div>
  )
}
