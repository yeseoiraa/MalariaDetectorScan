export default function StatCard({ value, label, className = '' }) {
  return (
    <div className={`rounded-2xl border border-line bg-white p-6 ${className}`}>
      <p className="font-display text-5xl leading-none text-brand-dark">{value}</p>
      <p className="mt-3 text-base text-muted">{label}</p>
    </div>
  )
}
