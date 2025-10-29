import { create } from 'zustand'

export type Speaker = { id: string; name: string; community?: string }
export type Utterance = { id: string; text: string; language: 'de'|'en'|'es' }
export type Context = { id: string; timeISO: string; location?: string; worldFacts: Record<string, boolean|number|string> }
export type HoldingTrue = { id: string; speakerId: string; utteranceId: string; contextId: string; holds: boolean }

export type TSentenceHypothesis = {
  id: string;
  utteranceId: string;
  rhsPredicate: string;
  parameters: string[];
  notes?: string;
  score: { lawlike:number; charity:number; nonCoextensional:number };
  isInterpretive?: boolean;
}

type AppState = {
  speakers: Speaker[]
  utterances: Utterance[]
  contexts: Context[]
  holdings: HoldingTrue[]
  addObservation: (o: HoldingTrue) => void
}

export const useApp = create<AppState>((set) => ({
  speakers: [], utterances: [], contexts: [], holdings: [],
  addObservation: (o) => set((s)=>({ holdings: [...s.holdings, o] }))
}))
