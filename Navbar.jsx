import { Link } from 'react-router-dom'

const linkClass =
  'text-[clamp(14px,1.7vw,21.6px)] text-black transition-colors hover:text-brand-dark'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-nav shadow-[0_2.7px_2.7px_rgba(0,0,0,0.25)]">
      <div className="mx-auto flex h-[88px] max-w-[1300px] items-center justify-between gap-4 px-6 md:h-[118px] md:px-[72px]">
        <Link to="/" className="flex items-center gap-4">
          {/* TODO: ganti dengan logo asli dari Figma (export SVG) */}
          <span className="h-[38px] w-[47px] rounded-[6.75px] bg-brand shadow-[0_5.4px_2.7px_rgba(0,0,0,0.25)]" />
          <span className="text-[clamp(15px,1.7vw,21.6px)]">MalariaScanDetector</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className={linkClass}>Beranda</Link>
          <Link to={{ pathname: '/', hash: '#cara-kerja' }} className={linkClass}>Cara Kerja</Link>
          <Link to={{ pathname: '/', hash: '#tentang-model' }} className={linkClass}>Tentang Model</Link>
          <Link
            to="/deteksi"
            className="rounded-[6.75px] bg-brand px-8 py-2 text-[clamp(14px,1.7vw,21.6px)] text-[#fffbfb] shadow-[0_5.4px_2.7px_rgba(0,0,0,0.25)] [text-shadow:0_2.7px_2.7px_rgba(0,0,0,0.25)] transition hover:brightness-110"
          >
            Mulai Deteksi
          </Link>
        </nav>

        {/* Mobile: hanya CTA. TODO: hamburger menu kalau desain mobile sudah ada */}
        <Link
          to="/deteksi"
          className="rounded-[6.75px] bg-brand px-4 py-2 text-sm text-white shadow-[0_4px_2px_rgba(0,0,0,0.25)] md:hidden"
        >
          Mulai Deteksi
        </Link>
      </div>
    </header>
  )
}
