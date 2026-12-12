export default function ImageFrame({ src, alt, className = '', children }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-line bg-page ${className}`}>
      <img src={src} alt={alt} className="size-full object-cover" />
      {children}
    </div>
  )
}
