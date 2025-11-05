import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  es: {
    translation: {
      tour: 'Tour',
      observations: 'Observaciones',
      builder: 'Constructor T',
      restriction: 'Problema de restricción',
      tarski: 'Laboratorio Tarski',
      metaphor: 'Metáfora/Símil',
      tTheory: 'Laboratorio T-teoría',
      footer: 'Hecho para enseñar la interpretación radical y las T-oraciones (Davidson).',
      route: 'Ruta',
      welcome_title: '¿Qué intenta explicar una teoría del significado a la Davidson?',
      welcome_body: 'Una teoría Tarskiana adaptada al lenguaje natural que derive oraciones-T interpretativas de modo composicional, utilizando datos de “tener por verdadera” (holding true) y el principio de caridad.',
      cta_observe: 'Ir a Observaciones',
      cta_build: 'Ir al Constructor',
      add_observation: 'Agregar observación',
      utterance: 'Oración',
      context: 'Contexto',
      holds: 'Tiene por verdadera',
      evaluate: 'Evaluar candidato',
      candidate_rhs: 'RHS (condición de verdad)',
      score: 'Puntaje',
      lawlike: 'Ley-like',
      charity: 'Caridad',
      noncoext: 'No coextensionalidad',
      tTheoryLab: {
        loading: 'Cargando escenario...',
        title: 'Intercambio interactivo de T-teorías',
        subtitle: 'Sigue cómo dos intérpretes refinan sus hipótesis veritativas sobre el otro mientras avanza el diálogo.',
        progress: 'Turno {{current}} de {{total}}',
        scenarioCount: '{{count}} escenario disponible',
        scenarioCount_plural: '{{count}} escenarios disponibles',
        controls: {
          prev: 'Retroceder un turno',
          next: 'Avanzar turno',
          reset: 'Reiniciar'
        },
        conversationHeader: 'Cronología de la conversación',
        conversationHint: 'Recorre el intercambio para ver cómo cada enunciado revisa la teoría de la verdad en juego.',
        currentTurnHeader: 'Ajustes de hipótesis recientes',
        updateVerb: 'actualiza su lectura sobre',
        aboutSentence: 'para {{sentence}}',
        newHypothesis: '(introduce una hipótesis nueva)',
        confidenceChange: '(cambio de confianza: {{value}}%)',
        noShift: 'Sin ajustes de hipótesis en este turno: la confianza se mantuvo.',
        beforeStart: 'Podrás retroceder una vez iniciado el intercambio.',
        theoryHeader: 'T-teorías actuales',
        theoryHint: 'Cada tarjeta muestra lo que una participante tiene por verdadero acerca de la otra.',
        timeline: {
          logged: 'registrado',
          live: 'en curso',
          pending: 'pendiente'
        }
      }
    }
  },
  en: {
    translation: {
      tour: 'Tour',
      observations: 'Observations',
      builder: 'T-Builder',
      restriction: 'Restriction Problem',
      tarski: 'Tarski Lab',
      metaphor: 'Metaphor/Simile',
      tTheory: 'T-Theory Lab',
      footer: 'Built to teach radical interpretation and T-sentences (Davidson).',
      route: 'Route',
      welcome_title: 'What does a Davidson-style meaning theory aim to explain?',
      welcome_body: 'A Tarskian truth-theory adapted to natural language that derives interpretive T-sentences compositionally, using holding-true data and the principle of charity.',
      cta_observe: 'Go to Observations',
      cta_build: 'Go to Builder',
      add_observation: 'Add observation',
      utterance: 'Utterance',
      context: 'Context',
      holds: 'Holding true',
      evaluate: 'Evaluate candidate',
      candidate_rhs: 'RHS (truth condition)',
      score: 'Score',
      lawlike: 'Law-like',
      charity: 'Charity',
      noncoext: 'Non-coextensionality',
      tTheoryLab: {
        loading: 'Loading scenario...',
        title: 'Interactive T-theory exchange',
        subtitle: 'Track how two interpreters refine their truth-theoretic hypotheses about each other as the dialogue unfolds.',
        progress: 'Turn {{current}} of {{total}}',
        scenarioCount: '{{count}} scenario available',
        scenarioCount_plural: '{{count}} scenarios available',
        controls: {
          prev: 'Step back',
          next: 'Advance turn',
          reset: 'Reset'
        },
        conversationHeader: 'Conversation timeline',
        conversationHint: 'Step through the exchange to see how each utterance revises the working truth theory.',
        currentTurnHeader: 'Latest hypothesis shifts',
        updateVerb: 'updates their take on',
        aboutSentence: 'for {{sentence}}',
        newHypothesis: '(introduces a new hypothesis)',
        confidenceChange: '(confidence shift: {{value}}%)',
        noShift: 'No hypothesis adjustments on this turn; confidence stayed level.',
        beforeStart: 'Rewind will be available once the exchange begins.',
        theoryHeader: 'Current T-theories',
        theoryHint: 'Each card shows what one participant currently holds true about the other.',
        timeline: {
          logged: 'logged',
          live: 'live',
          pending: 'pending'
        }
      }
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'es',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  })

export default i18n
