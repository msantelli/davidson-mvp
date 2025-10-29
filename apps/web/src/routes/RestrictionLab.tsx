export default function RestrictionLab(){
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Problema de restricción</h2>
      <p className="opacity-80 text-sm">
        Clasificá T-oraciones: interpretativas vs. coextensionales o contaminadas (p.ej., añadir “y 2+2=4”).
        (MVP: placeholder para ejercicios arrastrables).
      </p>
      <ul className="list-disc pl-6 text-sm">
        <li>‘Snow is white’ ↔ ‘grass is green’ → no interpretativa.</li>
        <li>‘Snow is white’ ↔ ‘snow is white ∧ 2+2=4’ → falla ley-like.</li>
      </ul>
    </div>
  )
}
