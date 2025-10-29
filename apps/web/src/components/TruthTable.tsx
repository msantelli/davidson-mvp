import type { Context } from '../store'

type TruthTableProps = {
  predicate: string
  contexts: Context[]
  explanation?: string
}

/**
 * Displays a truth table showing how a predicate is satisfied across different contexts.
 * This visualizes Tarski-style compositional semantics.
 */
export default function TruthTable({ predicate, contexts, explanation }: TruthTableProps) {
  return (
    <div className="space-y-3">
      {explanation && (
        <p className="text-sm opacity-70">{explanation}</p>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-sm">
          <thead>
            <tr className="border-b-2">
              <th className="p-3 text-left font-semibold">Context</th>
              <th className="p-3 text-left font-semibold">Location</th>
              <th className="p-3 text-left font-semibold">World Facts</th>
              <th className="p-3 text-center font-semibold">Satisfied?</th>
            </tr>
          </thead>
          <tbody>
            {contexts.map((ctx) => {
              const facts = ctx.worldFacts
              const predicateKey = Object.keys(facts).find(key =>
                key.toLowerCase().includes(predicate.toLowerCase())
              )
              const isSatisfied = predicateKey ? Boolean(facts[predicateKey]) : false

              return (
                <tr key={ctx.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-mono text-xs">{ctx.id}</td>
                  <td className="p-3">{ctx.location || '—'}</td>
                  <td className="p-3">
                    <div className="space-y-1">
                      {Object.entries(facts).map(([key, value]) => (
                        <div key={key} className="text-xs font-mono">
                          <span className="opacity-60">{key}:</span>{' '}
                          <span className={value ? 'text-green-700 font-semibold' : 'text-red-700'}>
                            {String(value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="p-3 text-center">
                    {isSatisfied ? (
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                        ✓ True
                      </span>
                    ) : (
                      <span className="inline-block px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">
                        ✗ False
                      </span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="text-xs opacity-60 p-3 bg-gray-50 rounded">
        <strong>Tarski's insight:</strong> Truth is defined recursively via satisfaction.
        A sentence is true in a context iff its predicate is satisfied by the assignment
        of values in that context's world.
      </div>
    </div>
  )
}
