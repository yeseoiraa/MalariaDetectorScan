// Ilustrasi apusan darah (dekoratif, bukan citra asli). Satu sel berisi parasit.
const CELLS = [
  [78, 80, 46], [186, 58, 40], [286, 100, 48], [70, 196, 42], [178, 168, 58],
  [300, 220, 40], [110, 296, 47], [222, 290, 44], [320, 322, 30],
]

export default function CellArt() {
  return (
    <svg viewBox="0 0 360 360" className="mx-auto w-full max-w-md" role="img" aria-label="Ilustrasi sel darah merah dengan satu sel terinfeksi parasit">
      <circle cx="180" cy="180" r="178" fill="#f7f1f6" />
      {CELLS.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill="#dcaac4" />
          <circle cx={x} cy={y} r={r * 0.48} fill="#eccfdd" />
        </g>
      ))}
      <path d="M160 160c10-16 32-12 30 4-1 12-18 8-16 22-14 4-22-12-14-26Z" fill="#6b2f86" />
      <circle cx="197" cy="188" r="6" fill="#6b2f86" />
      <rect x="108" y="98" width="140" height="140" rx="16" fill="none" stroke="#69a933" strokeWidth="5" />
    </svg>
  )
}
