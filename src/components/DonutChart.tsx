import './DonutChart.css'

type Segment = {
  label: string
  value: number
  color: string
}

type DonutChartProps = {
  segments: Segment[]
  centerLabel?: string
}

export default function DonutChart({ segments, centerLabel }: DonutChartProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0)
  const radius = 54
  const stroke = 14
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="donut">
      <div className="donut__chart-wrap">
        <svg className="donut__svg" viewBox="0 0 140 140" role="img">
          <circle
            className="donut__track"
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            strokeWidth={stroke}
          />
          {segments.map((segment) => {
            const length = (segment.value / total) * circumference
            const dasharray = `${length} ${circumference - length}`
            const dashoffset = -offset
            offset += length
            return (
              <circle
                key={segment.label}
                className="donut__segment"
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth={stroke}
                strokeDasharray={dasharray}
                strokeDashoffset={dashoffset}
                transform="rotate(-90 70 70)"
              />
            )
          })}
        </svg>
        {centerLabel && <div className="donut__center">{centerLabel}</div>}
      </div>
      <ul className="donut__legend">
        {segments.map((segment) => (
          <li key={segment.label} className="donut__legend-item">
            <span
              className="donut__legend-dot"
              style={{ background: segment.color }}
            />
            <span className="donut__legend-label">{segment.label}</span>
            <span className="donut__legend-value">{segment.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
