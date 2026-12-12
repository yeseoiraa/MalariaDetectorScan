import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// React Router tidak otomatis scroll ke anchor setelah pindah route,
// jadi ditangani manual di sini.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      }, 0)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}
