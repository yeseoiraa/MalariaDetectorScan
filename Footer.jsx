export default function Footer() {
  return (
    <footer className="bg-[#528040] px-6 py-10 text-[#d9edc5] md:px-[52px]">
      <div className="mx-auto grid max-w-[1300px] gap-8 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <p className="text-[clamp(22px,2.5vw,32px)] text-[#f5f5f5]">MalariaScanDetector</p>
          <p className="mt-3 max-w-[500px] text-[clamp(14px,1.5vw,20px)] leading-snug tracking-[3px]">
            Klasifikasi malaria dari citra sel darah dengan CNN
          </p>
        </div>
        <div className="md:min-w-[360px]">
          <p className="text-[clamp(22px,2.5vw,32px)] text-[#f5f5f5]">Kelompok 10</p>
          <p className="mt-3 text-[clamp(14px,1.5vw,20px)] leading-snug tracking-[3px]">Komputasi Intelegensia 2026</p>
          <p className="text-[clamp(14px,1.5vw,20px)] leading-snug tracking-[3px]">FMIPA Universitas Indonesia</p>
        </div>
      </div>
    </footer>
  )
}
