import { useState } from 'react'
import { DOMAINS, type Domain } from '../types'
import type { InvestigationSession } from '../types'
import './AskScreen.css'

type AskScreenProps = {
  onInvestigate?: (payload: InvestigationSession) => void
}

export default function AskScreen({ onInvestigate }: AskScreenProps) {
  const [question, setQuestion] = useState('')
  const [domain, setDomain] = useState<Domain | null>(null)

  function handleInvestigate() {
    const payload = { question, domain }
    console.log(payload)
    onInvestigate?.(payload)
  }

  return (
    <main className="ask-screen">
      <div className="ask-panel">
        <h1 className="ask-title">Ask Synapse</h1>
        <p className="ask-subtitle">
          Describe a decision you are facing and choose a domain.
        </p>

        <label className="ask-label" htmlFor="question">
          Your question
        </label>
        <textarea
          id="question"
          className="ask-textarea"
          placeholder="What decision are you trying to make?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={5}
        />

        <fieldset className="ask-domains">
          <legend className="ask-label">Domain</legend>
          <div className="ask-chips">
            {DOMAINS.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`ask-chip${domain === tag ? ' ask-chip--selected' : ''}`}
                aria-pressed={domain === tag}
                onClick={() => setDomain(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </fieldset>

        <button
          type="button"
          className="ask-submit"
          onClick={handleInvestigate}
        >
          Investigate this decision
        </button>
      </div>
    </main>
  )
}
