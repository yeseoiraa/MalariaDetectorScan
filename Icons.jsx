// Ikon sementara (gaya lucide). TODO: ganti dengan SVG asli dari Figma (image 5/6/7, Arrow 1, image 13)
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const UploadIcon = (p) => (
  <svg width="30" height="30" viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 16V4M7 9l5-5 5 5" /><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
  </svg>
)
export const CogIcon = (p) => (
  <svg width="30" height="30" viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
  </svg>
)
export const CheckCircleIcon = (p) => (
  <svg width="30" height="30" viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" />
  </svg>
)
export const AlertIcon = (p) => (
  <svg width="30" height="30" viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="9" /><path d="M12 7v6M12 16.5h.01" />
  </svg>
)
export const ArrowRightIcon = (p) => (
  <svg width="25" height="25" viewBox="0 0 24 24" {...base} strokeWidth={2.2} {...p}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
)
