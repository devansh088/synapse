import type { InvestigationSession } from '../types'
import {
  LIVE_AGREEMENT_PERCENT,
  LIVE_MODELS,
  type ModelVerdict,
} from '../data/placeholders'
import Waveform from '../components/Waveform'
import SynthesisEngine from '../components/SynthesisEngine'
import './LiveReasoningScreen.css'

type LiveReasoningScreenProps = {
  session: InvestigationSession
}

const VERDICT_LABELS: Record<ModelVerdict, string> = {
  supporting: 'Supporting',
  disagreeing: 'Disagreeing',
  partial: 'Partial',
  concern: 'Concern',
}

const VERDICT_COLORS: Record<ModelVerdict, string> = {
  supporting: '#4fd8c4',
  disagreeing: '#e05c5c',
  partial: '#e0a94a',
  concern: '#e0a94a',
}

const STATUS_LABELS = {
  queued: 'Queued',
  responding: 'Responding',
  done: 'Done',
} as const

export default function LiveReasoningScreen({ session }: LiveReasoningScreenProps) {
  return (
    <main className="live-screen">
      <header className="live-header">
        <div className="live-brand">
          <span className="live-brand__icon">◈</span>
          <span className="live-brand__name">Synapse</span>
        </div>
        <span className="live-header__badge">Live Reasoning</span>
      </header>

      <section className="live-question panel">
        <p className="panel__label">Your Question</p>
        <p className="live-question__text">
          {session.question || 'No question provided.'}
        </p>
        {session.domain && (
          <span className="live-question__tag">{session.domain}</span>
        )}
      </section>

      <section className="live-models">
        {LIVE_MODELS.map((model) => (
          <article key={model.id} className="model-card panel">
            <div className="model-card__header">
              <span className="model-card__icon">⬡</span>
              <span className="model-card__name">{model.name}</span>
            </div>

            <span
              className={`model-card__status model-card__status--${model.status}`}
            >
              {STATUS_LABELS[model.status]}
            </span>

            <span
              className="model-card__verdict"
              style={{ color: VERDICT_COLORS[model.verdict] }}
            >
              {VERDICT_LABELS[model.verdict]}
            </span>

            <p className="model-card__summary">{model.summary}</p>

            <Waveform
              active={model.status !== 'queued'}
              color={VERDICT_COLORS[model.verdict]}
            />
          </article>
        ))}
      </section>

      <SynthesisEngine />

      <section className="live-agreement panel">
        <div className="live-agreement__header">
          <span className="panel__label">Model Agreement</span>
          <span className="live-agreement__percent">{LIVE_AGREEMENT_PERCENT}%</span>
        </div>
        <div className="live-agreement__track">
          <div
            className="live-agreement__fill"
            style={{ width: `${LIVE_AGREEMENT_PERCENT}%` }}
          />
        </div>
      </section>
    </main>
  )
}
