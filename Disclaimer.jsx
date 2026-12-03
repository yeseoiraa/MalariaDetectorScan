export default function Disclaimer({ children }) {
  return (
    <p className="mx-auto mt-6 flex max-w-[900px] items-center gap-3 text-[13.5px] leading-relaxed tracking-[2px] text-muted">
      <svg className="shrink-0" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#69a933" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </svg>
      <span>{children}</span>
    </p>
  )
}
