export default function ConfidenceBar({ value }) {
  const pct = Math.round(value * 1000) / 10 // 1 desimal
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Confidence score"
      className="relative h-[44.5px] w-full rounded-[13.5px] bg-white p-[6px] shadow-[0_2.7px_2.7px_rgba(0,0,0,0.25),inset_0_2.7px_2.7px_rgba(0,0,0,0.25)]"
    >
      <div
        className="grid h-full min-w-[3.5rem] place-items-center rounded-[10px] bg-bar text-sm font-bold text-ink transition-all duration-700"
        style={{ width: `${pct}%` }}
      >
        {pct}%
      </div>
    </div>
  )
}
