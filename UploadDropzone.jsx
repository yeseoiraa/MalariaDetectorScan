import { useRef, useState } from 'react'
import { UploadIcon } from './Icons.jsx'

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
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return
        e.preventDefault()
        inputRef.current?.click()
      }}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handle(e.dataTransfer.files?.[0]) }}
      className={`flex min-h-64 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-6 text-center transition hover:border-brand hover:bg-dropzone ${
        dragging ? 'border-brand bg-dropzone' : 'border-brand-light/60 bg-page'
      }`}
    >
      <span className="grid size-14 place-items-center rounded-full bg-nav text-brand-dark">
        <UploadIcon />
      </span>
      <p className="text-xl">Tarik gambar ke sini atau klik untuk memilih</p>
      <p className="text-base text-muted">JPG atau PNG, maksimal 4 MB</p>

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
