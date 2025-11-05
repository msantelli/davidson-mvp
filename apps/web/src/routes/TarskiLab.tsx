import { useTranslation } from 'react-i18next'
import { useApp } from '../store'
import TruthTable from '../components/TruthTable'

export default function TarskiLab() {
  const { t, i18n } = useTranslation()
  const app = useApp()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">{t('tarski')}</h2>
        <p className="text-sm opacity-70 mt-2">
          {i18n.language === 'es'
            ? 'Visualización de cómo predicados se satisfacen en diferentes contextos usando semántica Tarskiana'
            : 'Visualization of how predicates are satisfied across contexts using Tarskian semantics'}
        </p>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="font-semibold mb-2">
          {i18n.language === 'es' ? 'La Teoría de Tarski adaptada por Davidson' : 'Tarski\'s Theory adapted by Davidson'}
        </h3>
        <p className="text-sm opacity-80">
          {i18n.language === 'es'
            ? 'Una teoría del significado debe derivar T-oraciones composicionalmente. Davidson usa la maquinaria de Tarski (satisfacción por asignaciones) para generar teoremas que funcionan como interpretaciones.'
            : 'A theory of meaning must derive T-sentences compositionally. Davidson uses Tarski\'s machinery (satisfaction by assignments) to generate theorems that function as interpretations.'}
        </p>
      </div>

      <div>
        <h3 className="font-semibold mb-3">
          {i18n.language === 'es'
            ? 'Ejemplo: Predicado "rainingNear" en tres contextos'
            : 'Example: "rainingNear" predicate across three contexts'}
        </h3>
        {/* TODO: Provide a fallback or loading state when contexts are not yet hydrated so the table renders predictably. */}
        <TruthTable
          predicate="rainingNear"
          contexts={app.contexts}
          explanation={
            i18n.language === 'es'
              ? 'Cada contexto tiene hechos del mundo (worldFacts). El predicado se satisface cuando el hecho correspondiente es verdadero.'
              : 'Each context has world facts. The predicate is satisfied when the corresponding fact is true.'
          }
        />
      </div>

      <div className="p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-sm mb-2">
          {i18n.language === 'es' ? '🔑 Composicionalidad' : '🔑 Compositionality'}
        </h4>
        <p className="text-sm opacity-80">
          {i18n.language === 'es'
            ? 'El significado de oraciones complejas se construye recursivamente desde partes más simples. Los axiomas léxicos especifican condiciones de satisfacción, y las reglas estructurales combinan estas condiciones.'
            : 'The meaning of complex sentences is built recursively from simpler parts. Lexical axioms specify satisfaction conditions, and structural rules combine these conditions.'}
        </p>
      </div>

      <div className="border-l-4 border-green-500 pl-4 py-2">
        <p className="text-sm font-mono">
          <strong>Axiom:</strong> 'rainingNear(x,t)' is satisfied by {'<'}speaker, time{'>'} iff it is raining near speaker at time
        </p>
        <p className="text-sm font-mono mt-2">
          <strong>Theorem:</strong> 'Llueve' is true (in context c) iff it is raining near the speaker of c at the time of c
        </p>
      </div>
    </div>
  )
}
