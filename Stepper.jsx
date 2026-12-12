const STEPS = ['Unggah gambar', 'Diproses', 'Hasil']

/** current: 0 = upload/preview, 1 = loading, 2 = hasil */
export default function Stepper({ current }) {
  return (
    <ol className="mx-auto flex max-w-xl items-start" aria-label="Langkah deteksi">
      {STEPS.map((label, i) => (
        <li key={label} aria-current={i === current ? 'step' : undefined} className="relative flex flex-1 flex-col items-center gap-2">
          {i > 0 && (
            <span className={`absolute right-1/2 top-4 h-0.5 w-full ${i <= current ? 'bg-brand' : 'bg-line'}`} aria-hidden />
          )}
          <span
            className={`relative z-10 grid size-9 place-items-center rounded-full border-2 text-sm transition-colors ${
              i <= current ? 'border-brand bg-brand text-white' : 'border-line bg-white text-muted'
            }`}
          >
            {i < current ? '✓' : i + 1}
          </span>
          <span className={`text-center text-sm ${i === current ? 'text-ink' : 'text-muted'}`}>{label}</span>
        </li>
      ))}
    </ol>
  )
}
