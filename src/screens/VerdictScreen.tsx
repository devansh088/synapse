import { VERDICT } from '../data/placeholders'
import DonutChart from '../components/DonutChart'
import './VerdictScreen.css'

export default function VerdictScreen() {
  const agreementTotal = VERDICT.agreementBreakdown.find(
    (s) => s.label === 'Agreement',
  )?.value

  return (
    <main className="verdict-screen">
      <header className="verdict-header">
        <div className="verdict-brand">
          <span className="verdict-brand__icon">◈</span>
          <span className="verdict-brand__name">Synapse</span>
        </div>
        <span className="verdict-header__badge">Verdict</span>
      </header>

      <div className="verdict-layout">
        <div className="verdict-main">
          <section className="verdict-answer panel">
            <p className="panel__label">Final Answer</p>
            <p className="verdict-answer__text">{VERDICT.finalAnswer}</p>
          </section>

          <section className="verdict-section panel">
            <h2 className="verdict-section__title">Key Agreements</h2>
            <ul className="verdict-list">
              {VERDICT.keyAgreements.map((item) => (
                <li key={item} className="verdict-list__item verdict-list__item--agree">
                  <span className="verdict-list__icon">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="verdict-section panel verdict-section--minority">
            <h2 className="verdict-section__title">Minority View</h2>
            <p className="verdict-minority">{VERDICT.minorityView}</p>
          </section>
        </div>

        <aside className="verdict-sidebar">
          <section className="verdict-confidence panel">
            <p className="panel__label">Confidence Level</p>
            <p className="verdict-confidence__value">{VERDICT.confidence}%</p>
            <div className="verdict-confidence__track">
              <div
                className="verdict-confidence__fill"
                style={{ width: `${VERDICT.confidence}%` }}
              />
            </div>
            <p className="verdict-confidence__label">High Confidence</p>
          </section>

          <section className="verdict-donut panel">
            <p className="panel__label">Agreement Overview</p>
            <DonutChart
              segments={VERDICT.agreementBreakdown}
              centerLabel={agreementTotal ? `${agreementTotal}%` : undefined}
            />
          </section>
        </aside>
      </div>
    </main>
  )
}
