export default function StepCard({ number, icon, title, children }) {
  return (
    <article className="rounded-[20px] bg-card p-6 shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between">
        <span className="grid h-[57px] w-[75px] place-items-center rounded-[20px] bg-bar text-white">{icon}</span>
        <span className="font-slab text-[clamp(44px,5vw,64px)] leading-none tracking-[0.15em] text-bar">{number}</span>
      </div>
      <h3 className="mt-6 text-[clamp(20px,2.1vw,27px)] tracking-[4px] text-ink">{title}</h3>
      <p className="mt-3 text-[clamp(15px,1.5vw,20px)] leading-[1.25] tracking-[3px] text-muted">{children}</p>
    </article>
  )
}
