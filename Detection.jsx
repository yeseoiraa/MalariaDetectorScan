import { Link } from 'react-router-dom'
import useDetection from '../hooks/useDetection.js'
import Stepper from '../components/Stepper.jsx'
import UploadDropzone from '../components/UploadDropzone.jsx'
import ImageFrame from '../components/ImageFrame.jsx'
import ConfidenceBar from '../components/ConfidenceBar.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'
import Disclaimer from '../components/Disclaimer.jsx'
import Button from '../components/Button.jsx'
import Explanation from '../components/Explanation.jsx'
import { LOW_CONFIDENCE, IS_MOCK } from '../services/api.js'

const TITLES = {
  idle: ['Unggah Foto', 'Pilih gambar sel darah dari perangkatmu, lalu lihat preview-nya sebelum diproses.'],
  selected: ['Unggah Foto', 'Pilih gambar sel darah dari perangkatmu, lalu lihat preview-nya sebelum diproses.'],
  loading: ['Gambar Diproses', 'Model CNN menganalisis pola pada gambar dan menentukan kelas dari sel tersebut.'],
  success: ['Hasil Deteksi', 'Hasil berupa Parasitized atau Uninfected, lengkap dengan confidence score.'],
}

// Varian tampilan hasil. Hanya Parasitized yang ada di desain Figma;
// sisanya TODO minta desain final (warna & copy).
function getVariant(result) {
  if (result.label === 'Invalid') {
    return {
      title: 'Bukan Citra Sel Darah',
      color: 'text-warn',
      tone: 'bg-warn',
      text: 'Gambar ini tidak terdeteksi sebagai citra sel darah. Unggah foto sel darah hasil mikroskop yang jelas, bukan foto lain.',
      showScore: false,
    }
  }
  if (result.confidence < LOW_CONFIDENCE) {
    return {
      title: 'Kurang Yakin',
      color: 'text-warn',
      tone: 'bg-warn',
      text: `Model kurang yakin dengan hasilnya (kecenderungan: ${result.label}). Pastikan gambar adalah sel darah yang jelas dan tidak blur, lalu coba lagi.`,
      showScore: true,
    }
  }
  if (result.label === 'Parasitized') {
    return {
      title: 'Parasitized',
      color: 'text-danger',
      tone: 'bg-danger',
      text: 'Model mendeteksi terdapat sel darah yang terinfeksi oleh malaria',
      showScore: true,
    }
  }
  return {
    title: 'Uninfected',
    color: 'text-brand-dark',
      tone: 'bg-brand',
    text: 'Model tidak mendeteksi adanya infeksi malaria pada sel darah ini',
    showScore: true,
  }
}

export default function Detection() {
  const d = useDetection()
  const [title, subtitle] = TITLES[d.status]

  return (
    <main className="mx-auto max-w-4xl px-4 pb-16 pt-8">
      {IS_MOCK && (
        <p className="mb-6 rounded-xl bg-warn-soft px-4 py-3 text-center text-base text-warn">
          Mode demo aktif: hasil di bawah ACAK dan bukan dari model. Set VITE_USE_MOCK=false di .env untuk memakai backend.
        </p>
      )}
      <Stepper current={d.step} />

      <h1 className="mt-8 text-center font-display text-[clamp(32px,4vw,44px)] leading-tight">{title}</h1>
      <p className="mx-auto mt-2 max-w-xl text-center text-base leading-relaxed text-muted">{subtitle}</p>

      <section className="mt-8 rounded-3xl border border-line bg-white p-5 shadow-sm md:p-8">
        {d.status === 'idle' && (
          <>
            <UploadDropzone onFile={d.selectFile} />
            <ErrorAlert message={d.error} />
          </>
        )}

        {d.status === 'selected' && (
          <>
            <div className="flex flex-col items-center gap-6 md:flex-row md:gap-8">
              <ImageFrame src={d.previewUrl} alt="Preview sel darah" className="aspect-square w-full max-w-72 shrink-0" />
              <div className="min-w-0">
                <p className="break-all text-xl">{d.file.name}</p>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  Pastikan foto yang diunggah merupakan penampang sel darah, jelas, dan tidak blur atau rusak.
                </p>
              </div>
            </div>
            <ErrorAlert message={d.error} />
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <Button variant="outline" onClick={d.reset}>Ganti gambar</Button>
              <Button onClick={d.submit}>Deteksi</Button>
            </div>
          </>
        )}

        {d.status === 'loading' && (
          <div className="grid place-items-center gap-4" aria-live="polite">
            <ImageFrame src={d.previewUrl} alt="Gambar sedang diproses" className="aspect-square w-full max-w-80">
              <span className="animate-scan absolute left-0 h-1 w-full bg-brand-light shadow-[0_0_14px_3px_rgba(105,169,51,0.8)]" />
            </ImageFrame>
            <p className="text-base text-muted">Menganalisis gambar…</p>
          </div>
        )}

        {d.status === 'success' && (() => {
          const v = getVariant(d.result)
          return (
            <div aria-live="polite">
              <div className="flex flex-col gap-6 md:flex-row md:gap-8">
                <ImageFrame src={d.previewUrl} alt="Gambar yang dianalisis" className="aspect-square w-full max-w-72 shrink-0 self-center md:self-start" />
                <div className="min-w-0 flex-1">
                  <p className={`font-display text-5xl ${v.color}`}>{v.title}</p>
                  <p className="mt-3 text-base leading-relaxed text-muted">{v.text}</p>
                  {v.showScore && (
                    <div className="mt-6">
                      <ConfidenceBar value={d.result.confidence} tone={v.tone} />
                    </div>
                  )}
                </div>
              </div>
              {d.result.label !== 'Invalid' && <Explanation result={d.result} />}
              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <Button variant="outline" as={Link} to="/">Beranda</Button>
                <Button onClick={d.reset}>Unggah lagi</Button>
              </div>
            </div>
          )
        })()}
      </section>

      <Disclaimer>
        {d.status === 'success'
          ? 'Hasil prediksi bukan diagnosis tenaga medis. Konsultasikan ke tenaga medis untuk menindaklanjuti.'
          : 'Hasil prediksi hanya untuk keperluan pembelajaran dan bukan pengganti diagnosis tenaga medis.'}
      </Disclaimer>
    </main>
  )
}
