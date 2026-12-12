export default function ConfidenceBar({ value, tone = 'bg-brand' }) {
  const pct = Math.round(value * 1000) / 10 // 1 desimal
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-base text-muted">Confidence score</span>
        <span className="font-display text-3xl">{pct}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Confidence score"
        className="mt-2 h-3 overflow-hidden rounded-full bg-line"
      >
        <div className={`h-full rounded-full transition-all duration-700 ${tone}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
