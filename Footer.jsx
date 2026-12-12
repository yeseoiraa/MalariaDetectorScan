export default function Footer() {
  return (
    <footer className="bg-brand-dark px-5 py-10 text-[#e4f2d6]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:justify-between">
        <div>
          <p className="text-xl text-white">MalariaScanDetector</p>
          <p className="mt-2 text-base">Klasifikasi malaria dari citra sel darah dengan CNN</p>
        </div>
        <div>
          <p className="text-xl text-white">Kelompok 10</p>
          <p className="mt-2 text-base">Komputasi Intelegensia 2026</p>
          <p className="text-base">FMIPA Universitas Indonesia</p>
        </div>
      </div>
    </footer>
  )
}
