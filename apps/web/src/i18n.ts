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
      noncoext: 'No coextensionalidad'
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
      noncoext: 'Non-coextensionality'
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
