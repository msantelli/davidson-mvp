import { TTheoryScenario } from '../domain/tTheory'

const fieldNotebookSunrise: TTheoryScenario = {
  id: 'field-notebook-sunrise',
  name: 'Sunrise greeting in the field notebook',
  description: 'Iris and Luca refine hypotheses about "monto" as they open their day-long observation session.',
  participants: [
    { id: 'iris', name: 'Iris', description: 'Interpreter keeping a compact field notebook.' },
    { id: 'luca', name: 'Luca', description: 'Local villager guiding Iris through morning rituals.' }
  ],
  seedPerspectives: [
    {
      interpreterId: 'iris',
      subjectId: 'luca',
      hypotheses: [
        {
          id: 'greet',
          sentence: '"Monto!"',
          truthCondition: 'Luca says "Monto!" iff he greets a familiar visitor at dawn.',
          confidence: 0.35,
          justification: 'Two earlier dawn meetings featured the same exclamation and smiles.'
        }
      ]
    },
    {
      interpreterId: 'luca',
      subjectId: 'iris',
      hypotheses: [
        {
          id: 'notebook',
          sentence: '"Morning"',
          truthCondition: 'Iris says "Morning" iff she signals readiness to record the exchange.',
          confidence: 0.25,
          justification: 'She opens her notebook whenever she says it.'
        }
      ]
    }
  ],
  turns: [
    {
      id: 'turn-1',
      speakerId: 'luca',
      targetId: 'iris',
      utterance: 'Monto!',
      gloss: 'Luca arrives smiling, gesturing toward the sunrise.',
      annotation: 'Iris observes tone, gesture, and timing.',
      adjustments: [
        {
          interpreterId: 'iris',
          subjectId: 'luca',
          hypothesis: {
            id: 'greet',
            sentence: '"Monto!"',
            truthCondition: 'Luca says "Monto!" iff he greets a familiar visitor at dawn.',
            confidence: 0.55,
            justification: 'Warm tone with sunrise context raises her confidence.'
          }
        }
      ]
    },
    {
      id: 'turn-2',
      speakerId: 'iris',
      targetId: 'luca',
      utterance: 'Morning - monto?',
      gloss: 'Iris echoes the word with questioning intonation while touching her notebook.',
      annotation: 'Luca infers Iris associates "monto" with their greeting routine.',
      adjustments: [
        {
          interpreterId: 'luca',
          subjectId: 'iris',
          hypothesis: {
            id: 'notebook',
            sentence: '"Morning"',
            truthCondition: 'Iris says "Morning" iff she initiates the shared greeting routine.',
            confidence: 0.45,
            justification: 'Questioning echo paired with notebook suggests coordination.'
          }
        }
      ]
    },
    {
      id: 'turn-3',
      speakerId: 'luca',
      targetId: 'iris',
      utterance: 'Monto sani.',
      gloss: 'He adds "sani" while offering a small basket of fruit.',
      annotation: 'Iris notes the new modifier and the gift exchange.',
      adjustments: [
        {
          interpreterId: 'iris',
          subjectId: 'luca',
          hypothesis: {
            id: 'greet',
            sentence: '"Monto!"',
            truthCondition: 'Luca says "Monto!" iff he greets a familiar visitor at dawn.',
            confidence: 0.62,
            justification: 'Greeting persists even with added phrase.'
          }
        },
        {
          interpreterId: 'iris',
          subjectId: 'luca',
          hypothesis: {
            id: 'gift',
            sentence: '"sani"',
            truthCondition: 'Luca says "sani" iff he offers a modest gift alongside the greeting.',
            confidence: 0.4,
            justification: 'Basket offering accompanied the modifier.'
          }
        }
      ]
    },
    {
      id: 'turn-4',
      speakerId: 'iris',
      targetId: 'luca',
      utterance: 'If monto, then sunrise - yes?',
      gloss: 'Iris sketches the sun while pairing "monto" with a conditional.',
      annotation: 'Luca updates his view of Iris’s inferential moves.',
      adjustments: [
        {
          interpreterId: 'luca',
          subjectId: 'iris',
          hypothesis: {
            id: 'notebook',
            sentence: '"Morning"',
            truthCondition: 'Iris says "Morning" iff she initiates the shared greeting routine.',
            confidence: 0.5,
            justification: 'Conditional remark keeps focus on the routine.'
          }
        },
        {
          interpreterId: 'luca',
          subjectId: 'iris',
          hypothesis: {
            id: 'sun-link',
            sentence: '"If monto, then sunrise"',
            truthCondition: 'Iris asserts the sunrise link iff she tests her hypothesis aloud.',
            confidence: 0.35,
            justification: 'She sketches and seeks confirmation simultaneously.'
          }
        }
      ]
    }
  ]
}

export const tTheoryScenarios: TTheoryScenario[] = [fieldNotebookSunrise]

export const defaultTTheoryScenario = fieldNotebookSunrise
