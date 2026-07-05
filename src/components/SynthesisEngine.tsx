import './SynthesisEngine.css'

const LINE_COLORS = ['#4fd8c4', '#e05c5c', '#e0a94a', '#e0a94a']

export default function SynthesisEngine() {
  return (
    <div className="synthesis">
      <svg className="synthesis__lines" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true">
        {LINE_COLORS.map((color, i) => {
          const startX = 100 + i * 200
          return (
            <path
              key={i}
              d={`M ${startX} 0 C ${startX} 60, 400 60, 400 110`}
              fill="none"
              stroke={color}
              strokeWidth="1.5"
              opacity="0.55"
              className="synthesis__line"
            />
          )
        })}
      </svg>

      <div className="synthesis__engine">
        <div className="synthesis__orb">
          <div className="synthesis__orb-core" />
          <div className="synthesis__orb-ring synthesis__orb-ring--1" />
          <div className="synthesis__orb-ring synthesis__orb-ring--2" />
        </div>
        <p className="synthesis__label">Synthesis Engine</p>
        <p className="synthesis__status">Analyzing agreement across models…</p>
      </div>
    </div>
  )
}
