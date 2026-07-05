import './Waveform.css'

type WaveformProps = {
  active?: boolean
  color?: string
}

export default function Waveform({
  active = true,
  color = '#4fd8c4',
}: WaveformProps) {
  return (
    <div className={`waveform${active ? ' waveform--active' : ''}`} aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          className="waveform__bar"
          style={{
            ['--bar-color' as string]: color,
            ['--bar-delay' as string]: `${i * 0.06}s`,
            ['--bar-height' as string]: `${20 + ((i * 7) % 80)}%`,
          }}
        />
      ))}
    </div>
  )
}
