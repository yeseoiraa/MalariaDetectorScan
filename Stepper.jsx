const STEPS = ['Unggah gambar', 'Gambar di proses', 'Hasil deteksi']

/**
 * current: 0 = upload/preview, 1 = loading, 2 = hasil
 * Garis & titik sampai langkah aktif hijau, sisanya abu-abu.
 */
export default function Stepper({ current }) {
  const progress = (current / (STEPS.length - 1)) * 100

  return (
    <ol className="relative mx-auto flex w-full max-w-[900px] justify-between" aria-label="Langkah deteksi">
      {/* track abu-abu + progress hijau (dari tengah titik pertama ke titik terakhir) */}
      <span className="absolute left-[15px] right-[15px] top-[13px] h-[3px] bg-step-off" aria-hidden>
        <span
          className="block h-full bg-brand transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </span>

      {STEPS.map((label, i) => (
        <li
          key={label}
          aria-current={i === current ? 'step' : undefined}
          className={`relative z-10 flex flex-col gap-3 ${
            i === 0 ? 'items-start' : i === 1 ? 'items-center' : 'items-end'
          }`}
        >
          <span
            className={`size-[30px] rounded-full transition-colors duration-500 ${
              i <= current ? 'bg-brand-dark' : 'bg-step-off'
            }`}
          />
          <span className="text-[13.5px] tracking-[2px] text-ink">{label}</span>
        </li>
      ))}
    </ol>
  )
}
