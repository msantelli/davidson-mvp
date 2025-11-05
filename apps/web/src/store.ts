import { create } from 'zustand'
import {
  applyTurnAdjustments,
  clonePerspectives,
  TTheoryPerspective,
  TTheoryScenario,
  TTheoryTurnAdjustment,
} from './domain/tTheory'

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
  addObservation: (o) => set((s)=>({ holdings: [...s.holdings, o] })),
  // TODO: Provide explicit setters/hydration helpers for speakers, utterances, contexts, and holdings instead of exposing mutable arrays.
}))

export type {
  TTheoryHypothesis,
  TTheoryConversationTurn,
  TTheoryParticipant,
  TTheoryScenario
} from './domain/tTheory'

type TTheoryLabState = {
  scenario?: TTheoryScenario;
  currentTurnIndex: number;
  perspectives: TTheoryPerspective[];
  history: TTheoryPerspective[][];
  loadScenario: (scenario: TTheoryScenario) => void;
  advanceTurn: () => void;
  rewindTurn: () => void;
  seekToTurn: (turnIndex: number) => void;
  applyManualAdjustments: (adjustments: TTheoryTurnAdjustment[]) => void;
  resetScenario: () => void;
}

export const useTTheoryLab = create<TTheoryLabState>((set) => ({
  scenario: undefined,
  currentTurnIndex: -1,
  perspectives: [],
  history: [],
  loadScenario: (scenario) => {
    const initial = clonePerspectives(scenario.seedPerspectives)
    return set(() => ({
      scenario,
      currentTurnIndex: -1,
      perspectives: initial,
      history: [clonePerspectives(initial)]
    }))
  },
  advanceTurn: () => set((state) => {
    if (!state.scenario) {
      return state
    }

    const nextIndex = state.currentTurnIndex + 1
    if (nextIndex >= state.scenario.turns.length) {
      return state
    }

    const turn = state.scenario.turns[nextIndex]
    const updated = applyTurnAdjustments(state.perspectives, turn.adjustments)
    const nextHistory = state.history.slice(0, nextIndex + 1)
    nextHistory.push(clonePerspectives(updated))

    return {
      ...state,
      currentTurnIndex: nextIndex,
      perspectives: updated,
      history: nextHistory
    }
  }),
  rewindTurn: () => set((state) => {
    if (!state.scenario || state.currentTurnIndex < 0) {
      return state
    }

    const previousIndex = state.currentTurnIndex - 1
    const snapshotIndex = previousIndex + 1
    const snapshot = state.history[snapshotIndex] ?? state.history[0] ?? []

    return {
      ...state,
      currentTurnIndex: previousIndex,
      perspectives: clonePerspectives(snapshot)
    }
  }),
  seekToTurn: (targetIndex) => set((state) => {
    if (!state.scenario) {
      return state
    }

    const boundedIndex = Math.min(Math.max(targetIndex, -1), state.scenario.turns.length - 1)
    const rebuiltHistory: TTheoryPerspective[][] = []
    let next = clonePerspectives(state.scenario.seedPerspectives)
    rebuiltHistory.push(clonePerspectives(next))

    for (let i = 0; i <= boundedIndex; i++) {
      const turn = state.scenario.turns[i]
      next = applyTurnAdjustments(next, turn.adjustments)
      rebuiltHistory.push(clonePerspectives(next))
    }

    return {
      ...state,
      currentTurnIndex: boundedIndex,
      perspectives: boundedIndex === -1 ? clonePerspectives(state.scenario.seedPerspectives) : next,
      history: rebuiltHistory
    }
  }),
  applyManualAdjustments: (adjustments) => set((state) => {
    if (!adjustments.length) {
      return state
    }

    const updated = applyTurnAdjustments(state.perspectives, adjustments)
    const snapshotIndex = state.currentTurnIndex + 1
    const nextHistory = state.history.map((snapshot, idx) => {
      if (idx === snapshotIndex) {
        return clonePerspectives(updated)
      }
      return snapshot
    })

    if (!nextHistory[snapshotIndex]) {
      nextHistory[snapshotIndex] = clonePerspectives(updated)
    }

    return {
      ...state,
      perspectives: updated,
      history: nextHistory
    }
  }),
  resetScenario: () => set((state) => {
    if (!state.scenario) {
      return state
    }

    const initial = clonePerspectives(state.scenario.seedPerspectives)
    return {
      ...state,
      currentTurnIndex: -1,
      perspectives: initial,
      history: [clonePerspectives(initial)]
    }
  })
}))
