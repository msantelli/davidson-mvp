import TruthTable from '../components/TruthTable'
export default function TarskiLab(){
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Laboratorio Tarski</h2>
      <p className="opacity-80 text-sm">
        Visualizá cómo la satisfacción por asignaciones compone condiciones de verdad (placeholder).
      </p>
      <TruthTable />
    </div>
  )
}
