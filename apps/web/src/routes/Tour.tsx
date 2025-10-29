import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Tour() {
  const { t, i18n } = useTranslation()
  const isSpanish = i18n.language === 'es'

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">{t('welcome_title')}</h1>
        <p className="text-lg opacity-80">{t('welcome_body')}</p>
      </div>

      <div className="p-5 bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 rounded-lg">
        <h2 className="text-xl font-semibold mb-3">
          {isSpanish ? 'El Programa de Davidson' : 'Davidson\'s Program'}
        </h2>
        <p className="mb-3">
          {isSpanish
            ? 'Donald Davidson propuso una teoría revolucionaria: podemos explicar el significado usando una teoría de la verdad al estilo de Tarski. En lugar de postular "significados" como entidades misteriosas, derivamos T-oraciones composicionalmente.'
            : 'Donald Davidson proposed a revolutionary theory: we can explain meaning using a Tarski-style theory of truth. Instead of positing "meanings" as mysterious entities, we derive T-sentences compositionally.'}
        </p>
        <div className="p-3 bg-white rounded border font-mono text-sm">
          <strong>{isSpanish ? 'T-oración:' : 'T-sentence:'}</strong> '{isSpanish ? 'Llueve' : 'It rains'}' {isSpanish ? 'es verdadera' : 'is true'} <strong>iff</strong> {isSpanish ? 'está lloviendo' : 'it is raining'}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-lg">
          <h3 className="font-semibold mb-2">
            {isSpanish ? '1️⃣ Interpretación Radical' : '1️⃣ Radical Interpretation'}
          </h3>
          <p className="text-sm opacity-80">
            {isSpanish
              ? 'Como un lingüista de campo, observamos cuándo hablantes "tienen por verdaderas" ciertas oraciones en contextos específicos. Estos datos empíricos restringen nuestra teoría.'
              : 'Like a field linguist, we observe when speakers "hold true" certain sentences in specific contexts. This empirical data constrains our theory.'}
          </p>
          <Link to="/observations" className="inline-block mt-3 text-blue-600 hover:underline text-sm font-semibold">
            {t('cta_observe')} →
          </Link>
        </div>

        <div className="p-4 border rounded-lg">
          <h3 className="font-semibold mb-2">
            {isSpanish ? '2️⃣ Construcción de T-oraciones' : '2️⃣ T-sentence Construction'}
          </h3>
          <p className="text-sm opacity-80">
            {isSpanish
              ? 'Construimos candidatos de T-oraciones y las evaluamos según el principio de caridad: maximiza la verdad y la coherencia racional en las creencias del hablante.'
              : 'We construct T-sentence candidates and evaluate them using the principle of charity: maximize truth and rational coherence in the speaker\'s beliefs.'}
          </p>
          <Link to="/builder" className="inline-block mt-3 text-blue-600 hover:underline text-sm font-semibold">
            {t('cta_build')} →
          </Link>
        </div>
      </div>

      <div className="p-5 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <span>⚠️</span>
          {isSpanish ? 'El Problema de Restricción' : 'The Restriction Problem'}
        </h3>
        <p className="text-sm mb-3">
          {isSpanish
            ? 'No toda T-oración extensionalmente correcta es interpretativa. Por ejemplo:'
            : 'Not every extensionally correct T-sentence is interpretive. For example:'}
        </p>
        <div className="space-y-2 text-sm font-mono p-3 bg-white rounded border">
          <div className="text-red-700">❌ '{isSpanish ? 'La nieve es blanca' : 'Snow is white'}' {isSpanish ? 'es verdadera' : 'is true'} iff {isSpanish ? 'el pasto es verde' : 'grass is green'}</div>
          <div className="text-red-700">❌ '{isSpanish ? 'La nieve es blanca' : 'Snow is white'}' {isSpanish ? 'es verdadera' : 'is true'} iff {isSpanish ? 'la nieve es blanca' : 'snow is white'} ∧ 2+2=4</div>
        </div>
        <p className="text-sm mt-3">
          {isSpanish
            ? 'Davidson impone restricciones adicionales: law-likeness (semejanza a leyes), charity (caridad), y non-coextensionality (no-coextensionalidad).'
            : 'Davidson imposes additional constraints: law-likeness, charity, and non-coextensionality.'}
        </p>
        <Link to="/restriction" className="inline-block mt-3 text-yellow-700 hover:underline text-sm font-semibold">
          {isSpanish ? 'Explorar Problema de Restricción' : 'Explore Restriction Problem'} →
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Link to="/tarski" className="p-4 border rounded-lg hover:shadow-md transition-shadow">
          <div className="font-semibold mb-2">🔬 {t('tarski')}</div>
          <p className="text-xs opacity-70">
            {isSpanish
              ? 'Visualiza cómo funcionan las condiciones de satisfacción Tarskianas'
              : 'Visualize how Tarskian satisfaction conditions work'}
          </p>
        </Link>

        <Link to="/metaphor" className="p-4 border rounded-lg hover:shadow-md transition-shadow">
          <div className="font-semibold mb-2">🎭 {t('metaphor')}</div>
          <p className="text-xs opacity-70">
            {isSpanish
              ? 'Explora el límite entre semántica y pragmática'
              : 'Explore the boundary between semantics and pragmatics'}
          </p>
        </Link>

        <div className="p-4 border rounded-lg bg-gray-50">
          <div className="font-semibold mb-2">📚 {isSpanish ? 'Más Información' : 'Learn More'}</div>
          <p className="text-xs opacity-70">
            {isSpanish
              ? 'Basado en "Truth and Meaning" (1967) y "Radical Interpretation" (1973)'
              : 'Based on "Truth and Meaning" (1967) and "Radical Interpretation" (1973)'}
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <Link to="/observations" className="px-5 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 font-semibold">
          {t('cta_observe')}
        </Link>
        <Link to="/builder" className="px-5 py-3 rounded-lg border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold">
          {t('cta_build')}
        </Link>
      </div>
    </div>
  )
}
