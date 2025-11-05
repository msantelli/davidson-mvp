import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import trapsData from '../data/traps.json'
// TODO: Use trapsData to drive examples instead of the hard-coded list so updates stay in sync.

type TSentence = {
  id: string
  lhs: string
  rhs: string
  type: 'good' | 'coextensional' | 'not-lawlike'
  explanation: string
}

const examples: TSentence[] = [
  {
    id: 'e1',
    lhs: 'Llueve',
    rhs: 'it is raining near the speaker at the time of utterance',
    type: 'good',
    explanation: 'Interpretive: matches world facts compositionally'
  },
  {
    id: 'e2',
    lhs: 'Snow is white',
    rhs: 'grass is green',
    type: 'coextensional',
    explanation: 'Coextensional trap: accidentally true but not interpretive'
  },
  {
    id: 'e3',
    lhs: 'Snow is white',
    rhs: 'snow is white ∧ 2+2=4',
    type: 'not-lawlike',
    explanation: 'Not law-like: contains irrelevant mathematical truth'
  },
  {
    id: 'e4',
    lhs: 'The cat is on the mat',
    rhs: 'the cat is on the mat',
    type: 'good',
    explanation: 'Simple interpretive T-sentence (homophonic translation)'
  },
  {
    id: 'e5',
    lhs: 'Es regnet',
    rhs: 'rainingNear(speaker, time)',
    type: 'good',
    explanation: 'Good: uses proper predicate matching world facts'
  },
  {
    id: 'e6',
    lhs: 'All cordates are mortal',
    rhs: 'all renates are mortal',
    type: 'coextensional',
    explanation: 'Coextensional: cordate/renate are coextensive but different predicates'
  }
]

export default function RestrictionLab() {
  const { i18n } = useTranslation()
  const isSpanish = i18n.language === 'es'
  const [selected, setSelected] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)

  const handleClassify = (id: string, classification: string) => {
    setSelected({ ...selected, [id]: classification })
    setShowResults(false)
  }

  const checkAnswers = () => {
    setShowResults(true)
  }

  const score = examples.reduce((acc, ex) => {
    return acc + (selected[ex.id] === ex.type ? 1 : 0)
  }, 0)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">
          {isSpanish ? 'Problema de Restricción' : 'Restriction Problem'}
        </h2>
        <p className="text-sm opacity-70 mt-2">
          {isSpanish
            ? 'Clasifica estas T-oraciones: ¿Son interpretativas, coextensionales, o no law-like?'
            : 'Classify these T-sentences: Are they interpretive, coextensional, or not law-like?'}
        </p>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="font-semibold mb-2">
          {isSpanish ? '📖 Categorías' : '📖 Categories'}
        </h3>
        <div className="space-y-2 text-sm">
          <div><strong className="text-green-700">✓ Interpretive (good):</strong> {isSpanish ? 'Condiciones de verdad correctas y compositionales' : 'Correct, compositional truth conditions'}</div>
          <div><strong className="text-orange-700">⚠ Coextensional:</strong> {isSpanish ? 'Accidentalmente verdadera, no interpretativa' : 'Accidentally true, not interpretive'}</div>
          <div><strong className="text-red-700">✗ Not law-like:</strong> {isSpanish ? 'Contiene verdades irrelevantes' : 'Contains irrelevant truths'}</div>
        </div>
      </div>

      <div className="space-y-4">
        {examples.map((ex) => {
          const userAnswer = selected[ex.id]
          const isCorrect = userAnswer === ex.type
          const showFeedback = showResults && userAnswer

          return (
            <div
              key={ex.id}
              className={`p-4 border-2 rounded-lg ${
                showFeedback
                  ? isCorrect
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                  : 'border-gray-200'
              }`}
            >
              <div className="font-mono text-sm mb-3 p-3 bg-white rounded border">
                <strong>'{ex.lhs}'</strong> is true <strong>iff</strong> {ex.rhs}
              </div>

              <div className="flex gap-2 mb-2">
                <button
                  onClick={() => handleClassify(ex.id, 'good')}
                  className={`px-3 py-1 text-sm rounded border ${
                    userAnswer === 'good'
                      ? 'bg-green-600 text-white border-green-600'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  ✓ {isSpanish ? 'Interpretativa' : 'Interpretive'}
                </button>
                <button
                  onClick={() => handleClassify(ex.id, 'coextensional')}
                  className={`px-3 py-1 text-sm rounded border ${
                    userAnswer === 'coextensional'
                      ? 'bg-orange-600 text-white border-orange-600'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  ⚠ {isSpanish ? 'Coextensional' : 'Coextensional'}
                </button>
                <button
                  onClick={() => handleClassify(ex.id, 'not-lawlike')}
                  className={`px-3 py-1 text-sm rounded border ${
                    userAnswer === 'not-lawlike'
                      ? 'bg-red-600 text-white border-red-600'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  ✗ {isSpanish ? 'No law-like' : 'Not law-like'}
                </button>
              </div>

              {showFeedback && (
                <div className="text-sm mt-2 p-2 bg-white rounded">
                  {isCorrect ? (
                    <span className="text-green-700 font-semibold">✓ {isSpanish ? 'Correcto' : 'Correct'}!</span>
                  ) : (
                    <span className="text-red-700 font-semibold">✗ {isSpanish ? 'Incorrecto' : 'Incorrect'}</span>
                  )}
                  {' '} - {ex.explanation}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={checkAnswers}
          disabled={Object.keys(selected).length < examples.length}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          {isSpanish ? 'Verificar Respuestas' : 'Check Answers'}
        </button>
        {showResults && (
          <div className="text-lg font-semibold">
            {isSpanish ? 'Puntaje' : 'Score'}: {score}/{examples.length}
          </div>
        )}
      </div>

      <div className="p-4 bg-gray-50 rounded-lg text-sm">
        <h4 className="font-semibold mb-2">
          {isSpanish ? '🎯 Lección Clave' : '🎯 Key Lesson'}
        </h4>
        <p className="opacity-80">
          {isSpanish
            ? 'Davidson argumenta que no toda T-oración extensionalmente correcta es interpretativa. Necesitamos restricciones adicionales (caridad, law-likeness, no-coextensionalidad) para distinguir interpretaciones genuinas de coextensionalidades accidentales.'
            : 'Davidson argues that not every extensionally correct T-sentence is interpretive. We need additional constraints (charity, law-likeness, non-coextensionality) to distinguish genuine interpretations from accidental coextensionalities.'}
        </p>
      </div>
    </div>
  )
}
