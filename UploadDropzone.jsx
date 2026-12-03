import { useRef, useState } from 'react'

function ImagePlusIcon() {
  // TODO: ganti dengan SVG asli "image-plus" dari Figma kalau mau pixel-perfect
  return (
    <svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16 5h6M19 2v6" />
      <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
      <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
      <circle cx="9" cy="9" r="2" />
    </svg>
  )
}

export default function UploadDropzone({ onFile }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const handle = (file) => file && onFile(file)

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Unggah foto sel darah"
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handle(e.dataTransfer.files?.[0]) }}
      className={`flex min-h-[209px] cursor-pointer flex-col items-center justify-center gap-2 rounded-[17.5px] bg-dropzone font-ui shadow-[inset_0_7.8px_7.8px_rgba(0,0,0,0.25),0_7.8px_3.9px_rgba(0,0,0,0.25)] outline-offset-4 transition focus-visible:outline-2 focus-visible:outline-brand ${
        dragging ? 'ring-4 ring-brand' : ''
      }`}
    >
      <span className="grid size-[52.7px] place-items-center rounded-[11.7px] bg-[#f0f0f0]">
        <ImagePlusIcon />
      </span>
      <p className="text-[25px] font-bold text-[#1a1a1a]">Unggah Foto</p>
      <p className="text-[clamp(14px,1.6vw,21.5px)] text-[#999]">JPG or PNG, max. 5 MB</p>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        className="hidden"
        onChange={(e) => { handle(e.target.files?.[0]); e.target.value = '' }}
      />
    </div>
  )
}
