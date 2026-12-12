import { Link } from 'react-router-dom'

const linkClass = 'rounded-lg px-3 py-2 text-base text-muted transition-colors hover:text-ink'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-nav/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-5">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          {/* TODO: ganti dengan logo asli dari Figma (export SVG) */}
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand" aria-hidden>
            <span className="size-4 rounded-full border-[3px] border-white" />
          </span>
          <span className="hidden truncate text-lg min-[400px]:block">MalariaScanDetector</span>
        </Link>

        <nav className="flex items-center gap-2">
          <div className="hidden items-center gap-1 md:flex">
            <Link to="/" className={linkClass}>Beranda</Link>
            <Link to={{ pathname: '/', hash: '#cara-kerja' }} className={linkClass}>Cara Kerja</Link>
            <Link to={{ pathname: '/', hash: '#tentang-model' }} className={linkClass}>Tentang Model</Link>
          </div>
          <Link to="/deteksi" className="whitespace-nowrap rounded-xl bg-brand px-5 py-2.5 text-base text-white transition hover:bg-brand-dark">
            Mulai Deteksi
          </Link>
        </nav>
      </div>
    </header>
  )
}
