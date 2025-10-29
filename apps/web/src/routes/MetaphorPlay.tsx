import { useState } from 'react'
import { useTranslation } from 'react-i18next'

type Example = {
  id: string
  sentence: string
  literalMeaning: string
  pragmaticEffect: string
  isMetaphor: boolean
}

const examples: Example[] = [
  {
    id: 'm1',
    sentence: 'Juliet is the sun',
    literalMeaning: 'Juliet is identical to the star at the center of our solar system (false)',
    pragmaticEffect: 'Evokes warmth, brightness, life-giving qualities - a poetic comparison',
    isMetaphor: true
  },
  {
    id: 'm2',
    sentence: 'Juliet is like the sun',
    literalMeaning: 'Juliet shares some properties with the sun (comparison, possibly true)',
    pragmaticEffect: 'Explicitly marks the comparison, less poetic than metaphor',
    isMetaphor: false
  },
  {
    id: 'm3',
    sentence: 'Lawyers are sharks',
    literalMeaning: 'Lawyers are members of the species Selachimorpha (false)',
    pragmaticEffect: 'Suggests aggressiveness, predatory behavior',
    isMetaphor: true
  },
  {
    id: 'm4',
    sentence: 'Time flies',
    literalMeaning: 'Time engages in aerial locomotion (literally false)',
    pragmaticEffect: 'Suggests time passes quickly, often without notice',
    isMetaphor: true
  }
]

export default function MetaphorPlay() {
  const { i18n } = useTranslation()
  const isSpanish = i18n.language === 'es'
  const [selectedEx, setSelectedEx] = useState<string | null>(null)

  const selected = examples.find(ex => ex.id === selectedEx)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">
          {isSpanish ? 'Metáfora y Pragmática' : 'Metaphor and Pragmatics'}
        </h2>
        <p className="text-sm opacity-70 mt-2">
          {isSpanish
            ? 'Según Davidson, las metáforas significan literalmente lo que dicen. Sus efectos son pragmáticos, no semánticos.'
            : 'According to Davidson, metaphors mean literally what they say. Their effects are pragmatic, not semantic.'}
        </p>
      </div>

      <div className="p-5 bg-purple-50 border border-purple-200 rounded-lg">
        <h3 className="font-semibold mb-3">
          {isSpanish ? '📜 La Tesis de Davidson' : '📜 Davidson\'s Thesis'}
        </h3>
        <p className="text-sm mb-3">
          {isSpanish
            ? 'En "What Metaphors Mean" (1978), Davidson argumenta que las metáforas NO tienen un significado metafórico especial además del literal. Cuando Romeo dice "Julieta es el sol", la oración significa literalmente que Julieta = el sol (falso). Los efectos cognitivos y poéticos son cuestión de USO, no de SIGNIFICADO.'
            : 'In "What Metaphors Mean" (1978), Davidson argues that metaphors do NOT have a special metaphorical meaning beyond the literal. When Romeo says "Juliet is the sun", the sentence literally means Juliet = the sun (false). The cognitive and poetic effects are a matter of USE, not MEANING.'}
        </p>
        <div className="p-3 bg-white rounded text-sm border-l-4 border-purple-500">
          <strong>{isSpanish ? 'Implicación:' : 'Implication:'}</strong> {isSpanish ? 'La teoría del significado (T-oraciones) se mantiene austera. La pragmática explica los efectos adicionales.' : 'The theory of meaning (T-sentences) remains austere. Pragmatics explains additional effects.'}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">
          {isSpanish ? 'Ejemplos Interactivos' : 'Interactive Examples'}
        </h3>
        <div className="grid gap-3">
          {examples.map((ex) => (
            <button
              key={ex.id}
              onClick={() => setSelectedEx(ex.id)}
              className={`p-4 text-left border-2 rounded-lg transition-all ${
                selectedEx === ex.id
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="font-semibold flex items-center gap-2">
                {ex.isMetaphor ? '🎭' : '🔗'}
                <span>"{ex.sentence}"</span>
              </div>
              <div className="text-xs opacity-60 mt-1">
                {ex.isMetaphor
                  ? isSpanish ? '(Metáfora)' : '(Metaphor)'
                  : isSpanish ? '(Símil/Comparación)' : '(Simile/Comparison)'}
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="p-5 bg-white border-2 border-purple-500 rounded-lg space-y-4">
          <h4 className="font-semibold text-lg">"{selected.sentence}"</h4>

          <div>
            <div className="text-sm font-semibold text-purple-700 mb-1">
              {isSpanish ? '💬 Significado Literal (Semántica):' : '💬 Literal Meaning (Semantics):'}
            </div>
            <div className="p-3 bg-gray-50 rounded text-sm">
              {selected.literalMeaning}
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-purple-700 mb-1">
              {isSpanish ? '✨ Efecto Pragmático (Uso):' : '✨ Pragmatic Effect (Use):'}
            </div>
            <div className="p-3 bg-purple-50 rounded text-sm">
              {selected.pragmaticEffect}
            </div>
          </div>

          {selected.isMetaphor && (
            <div className="p-3 bg-yellow-50 border border-yellow-300 rounded text-sm">
              <strong>{isSpanish ? '🔑 Punto Clave:' : '🔑 Key Point:'}</strong>{' '}
              {isSpanish
                ? 'La T-oración para esta metáfora es simple y literalmente falsa. Los efectos poéticos/cognitivos no requieren una "segunda capa" de significado en la teoría semántica.'
                : 'The T-sentence for this metaphor is simple and literally false. The poetic/cognitive effects don\'t require a "second layer" of meaning in the semantic theory.'}
            </div>
          )}
        </div>
      )}

      <div className="p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-sm mb-2">
          {isSpanish ? '📊 Consecuencias para la Teoría' : '📊 Consequences for the Theory'}
        </h4>
        <ul className="text-sm space-y-1 opacity-80">
          <li>• {isSpanish ? 'La teoría del significado no necesita reglas especiales para metáforas' : 'The theory of meaning doesn\'t need special rules for metaphors'}</li>
          <li>• {isSpanish ? 'Las T-oraciones permanecen extensionales y compositionales' : 'T-sentences remain extensional and compositional'}</li>
          <li>• {isSpanish ? 'La interpretación y los efectos cognitivos son pragmáticos' : 'Interpretation and cognitive effects are pragmatic'}</li>
          <li>• {isSpanish ? 'Mantiene la separación entre semántica (verdad) y pragmática (uso)' : 'Maintains the separation between semantics (truth) and pragmatics (use)'}</li>
        </ul>
      </div>
    </div>
  )
}
