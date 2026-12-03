// Thumbnail dengan inset shadow seperti di desain
export default function ImageFrame({ src, alt, className = '', children }) {
  return (
    <div className={`relative overflow-hidden rounded-[16.9px] shadow-[0_2.7px_2.7px_rgba(0,0,0,0.25)] ${className}`}>
      <img src={src} alt={alt} className="size-full object-cover" />
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_6.75px_6.75px_2.7px_rgba(0,0,0,0.25)]" />
      {children}
    </div>
  )
}
