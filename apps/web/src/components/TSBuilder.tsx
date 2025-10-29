type TSBuilderProps = {
  utterance: string
  rhs: string
  onRhsChange: (newRhs: string) => void
}

/**
 * Component for constructing T-sentence candidates.
 * Allows user to input truth condition (RHS) for a given utterance.
 */
export default function TSBuilder({ utterance, rhs, onRhsChange }: TSBuilderProps) {
  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold">Build a T-Sentence Candidate</div>
      <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
        <div className="font-mono text-sm">
          <span className="text-blue-900">'{utterance}'</span>
          <span className="mx-2">is true</span>
          <span className="text-blue-900">iff</span>
          <span className="mx-2 text-green-700 font-semibold">{rhs || '___'}</span>
        </div>
      </div>
      <div>
        <label className="block text-xs opacity-70 mb-1">
          Truth Condition (RHS):
        </label>
        <input
          className="w-full border rounded-lg p-2 font-mono text-sm"
          value={rhs}
          onChange={(e) => onRhsChange(e.target.value)}
          placeholder="e.g., rainingNear(speaker,time)"
        />
        <div className="text-xs opacity-60 mt-1">
          Try: <code>rainingNear(speaker,time)</code> or test traps like{' '}
          <code>grass is green</code> or <code>rainingNear(x,t) ∧ 2+2=4</code>
        </div>
      </div>
    </div>
  )
}
