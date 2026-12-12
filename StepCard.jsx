export default function StepCard({ number, icon, title, children }) {
  return (
    <li className="rounded-2xl border border-line bg-white p-6">
      <div className="flex items-center justify-between">
        <span className="grid size-12 place-items-center rounded-xl bg-nav text-brand-dark">{icon}</span>
        <span className="font-display text-4xl text-brand-light" aria-hidden>{number}</span>
      </div>
      <h3 className="mt-5 text-xl">{title}</h3>
      <p className="mt-2 text-base leading-relaxed text-muted">{children}</p>
    </li>
  )
}
