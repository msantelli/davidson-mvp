import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { ConversationTimeline } from '../components/t-theory/ConversationTimeline'
import { PerspectiveBoard } from '../components/t-theory/PerspectiveBoard'
import { deriveConfidenceShifts } from '../domain/tTheory'
import { defaultTTheoryScenario, tTheoryScenarios } from '../data/tTheoryScenarios'
import { useTTheoryLab } from '../store'

export default function TTheoryLab() {
  const { t } = useTranslation()
  const scenario = useTTheoryLab((state) => state.scenario)
  const loadScenario = useTTheoryLab((state) => state.loadScenario)
  const currentTurnIndex = useTTheoryLab((state) => state.currentTurnIndex)
  const perspectives = useTTheoryLab((state) => state.perspectives)
  const history = useTTheoryLab((state) => state.history)
  const advanceTurn = useTTheoryLab((state) => state.advanceTurn)
  const rewindTurn = useTTheoryLab((state) => state.rewindTurn)
  const resetScenario = useTTheoryLab((state) => state.resetScenario)
  const seekToTurn = useTTheoryLab((state) => state.seekToTurn)

  useEffect(() => {
    if (!scenario) {
      loadScenario(defaultTTheoryScenario)
    }
  }, [scenario, loadScenario])

  if (!scenario) {
    return (
      <div className="p-6 border border-dashed border-slate-200 rounded-lg text-center text-slate-500">
        {t('tTheoryLab.loading')}
      </div>
    )
  }

  const previousSnapshot =
    currentTurnIndex >= 0 ? history[currentTurnIndex] ?? history[0] ?? [] : perspectives

  const confidenceShifts = useMemo(
    () => deriveConfidenceShifts(previousSnapshot, perspectives),
    [previousSnapshot, perspectives]
  )

  const changedHypotheses = confidenceShifts.filter(
    (shift) => shift.isNew || Math.abs(shift.delta) > 0.001
  )

  const totalTurns = scenario.turns.length
  const atConversationStart = currentTurnIndex < 0
  const atConversationEnd = currentTurnIndex >= totalTurns - 1
  const activeTurn = currentTurnIndex >= 0 ? scenario.turns[currentTurnIndex] : undefined

  const handleAdvance = () => {
    if (!atConversationEnd) {
      advanceTurn()
    }
  }

  const handleRewind = () => {
    if (!atConversationStart) {
      rewindTurn()
    }
  }

  const handleReset = () => {
    resetScenario()
  }

  const handleSelectTurn = (index: number) => {
    seekToTurn(index)
  }

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold">{t('tTheoryLab.title')}</h1>
            <p className="text-slate-600 mt-2 max-w-2xl">
              {t('tTheoryLab.subtitle')}
            </p>
          </div>
          <div className="border border-slate-200 rounded-lg p-3 text-sm bg-white shadow-sm">
            <div className="font-semibold">{scenario.name}</div>
            <div className="text-slate-500">{scenario.description}</div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span>
            {t('tTheoryLab.progress', {
              current: Math.max(currentTurnIndex + 1, 0),
              total: totalTurns
            })}
          </span>
          <span>·</span>
          <span>
            {t('tTheoryLab.scenarioCount', { count: tTheoryScenarios.length })}
          </span>
        </div>
      </section>

      <section className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleRewind}
          disabled={atConversationStart}
          className={`px-3 py-2 rounded border text-sm ${
            atConversationStart
              ? 'cursor-not-allowed border-slate-200 text-slate-400 bg-white'
              : 'border-slate-300 hover:border-blue-400 hover:text-blue-600'
          }`}
        >
          {t('tTheoryLab.controls.prev')}
        </button>
        <button
          type="button"
          onClick={handleAdvance}
          disabled={atConversationEnd}
          className={`px-3 py-2 rounded border text-sm ${
            atConversationEnd
              ? 'cursor-not-allowed border-slate-200 text-slate-400 bg-white'
              : 'border-slate-300 hover:border-blue-400 hover:text-blue-600'
          }`}
        >
          {t('tTheoryLab.controls.next')}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-3 py-2 rounded border border-slate-200 text-sm hover:border-blue-400 hover:text-blue-600"
        >
          {t('tTheoryLab.controls.reset')}
        </button>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,320px)_1fr]">
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">{t('tTheoryLab.conversationHeader')}</h2>
            <p className="text-sm text-slate-500">
              {t('tTheoryLab.conversationHint')}
            </p>
          </div>
          <ConversationTimeline
            turns={scenario.turns}
            participants={scenario.participants}
            currentIndex={currentTurnIndex}
            onSelect={handleSelectTurn}
          />
          <div className="border rounded-lg p-4 bg-slate-50 text-sm text-slate-600">
            <div className="font-semibold text-slate-700 mb-2">
              {t('tTheoryLab.currentTurnHeader')}
            </div>
            {activeTurn ? (
              <div className="space-y-2">
                <div>
                  <span className="font-semibold">{activeTurn.utterance}</span>
                  <div className="text-xs text-slate-500">{activeTurn.gloss}</div>
                </div>
                {changedHypotheses.length > 0 ? (
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-600">
                    {changedHypotheses.map((shift) => (
                      <li key={`${shift.interpreterId}-${shift.subjectId}-${shift.hypothesisId}`}>
                        <span className="font-semibold">
                          {scenario.participants.find((p) => p.id === shift.interpreterId)?.name ?? shift.interpreterId}
                        </span>{' '}
                        {t('tTheoryLab.updateVerb')}{' '}
                        <span className="font-semibold">
                          {scenario.participants.find((p) => p.id === shift.subjectId)?.name ?? shift.subjectId}
                        </span>{' '}
                        {t('tTheoryLab.aboutSentence', { sentence: shift.hypothesis.sentence })}{' '}
                        {shift.isNew
                          ? t('tTheoryLab.newHypothesis')
                          : t('tTheoryLab.confidenceChange', {
                              value: Math.round(shift.delta * 100)
                            })}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-xs text-slate-500">
                    {t('tTheoryLab.noShift')}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-xs text-slate-500">
                {t('tTheoryLab.beforeStart')}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">{t('tTheoryLab.theoryHeader')}</h2>
            <p className="text-sm text-slate-500">
              {t('tTheoryLab.theoryHint')}
            </p>
          </div>
          <PerspectiveBoard
            perspectives={perspectives}
            participants={scenario.participants}
            shifts={confidenceShifts}
          />
        </div>
      </div>
    </div>
  )
}
