import { Link } from 'react-router-dom'
import useDetection from '../hooks/useDetection.js'
import Stepper from '../components/Stepper.jsx'
import UploadDropzone from '../components/UploadDropzone.jsx'
import ImageFrame from '../components/ImageFrame.jsx'
import ConfidenceBar from '../components/ConfidenceBar.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'
import Disclaimer from '../components/Disclaimer.jsx'
import Button from '../components/Button.jsx'
import { LOW_CONFIDENCE } from '../services/api.js'

const TITLES = {
  idle: ['Unggah Foto', 'Pilih gambar sel darah dari perangkatmu, lalu lihat preview-nya sebelum diproses.'],
  selected: ['Unggah Foto', 'Pilih gambar sel darah dari perangkatmu, lalu lihat preview-nya sebelum diproses.'],
  loading: ['Gambar di Proses', 'Model CNN menganalisis pola pada gambar dan menentukan kelas dari sel tersebut.'],
  success: ['Hasil Deteksi', 'Hasil berupa Parasitized atau Uninfected, lengkap dengan confidence score.'],
}

// Varian tampilan hasil. Hanya Parasitized yang ada di desain Figma;
// sisanya TODO minta desain final (warna & copy).
function getVariant(result) {
  if (result.label === 'Invalid') {
    return {
      title: 'Bukan Citra Sel Darah',
      color: 'text-warn',
      text: 'Gambar ini tidak terdeteksi sebagai citra sel darah. Unggah foto sel darah hasil mikroskop yang jelas, bukan foto lain.',
      showScore: false,
    }
  }
  if (result.confidence < LOW_CONFIDENCE) {
    return {
      title: 'Kurang Yakin',
      color: 'text-warn',
      text: `Model kurang yakin dengan hasilnya (kecenderungan: ${result.label}). Pastikan gambar adalah sel darah yang jelas dan tidak blur, lalu coba lagi.`,
      showScore: true,
    }
  }
  if (result.label === 'Parasitized') {
    return {
      title: 'Parasitized',
      color: 'text-danger',
      text: 'Model mendeteksi terdapat sel darah yang terinfeksi oleh malaria',
      showScore: true,
    }
  }
  return {
    title: 'Uninfected',
    color: 'text-brand-dark',
    text: 'Model tidak mendeteksi adanya infeksi malaria pada sel darah ini',
    showScore: true,
  }
}

export default function Detection() {
  const d = useDetection()
  const [title, subtitle] = TITLES[d.status]

  return (
    <main className="px-4 pb-16 pt-8 md:px-8">
      <Stepper current={d.step} />

      <h1 className="mt-6 bg-linear-to-r from-brand-dark to-[#c0daaa] bg-clip-text text-center font-display text-[clamp(32px,4vw,43px)] leading-tight text-transparent">
        {title}
      </h1>
      <p className="mx-auto mt-2 max-w-[826px] text-center text-[13.5px] tracking-[2px] text-muted">
        {subtitle}
      </p>

      <section className="mx-auto mt-8 max-w-[963px] rounded-[25.7px] bg-white p-6 md:p-[33px]">
        {d.status === 'idle' && (
          <>
            <UploadDropzone onFile={d.selectFile} />
            <ErrorAlert message={d.error} />
            <div className="mt-6 flex justify-end">
              <Button disabled>Deteksi</Button>
            </div>
          </>
        )}

        {d.status === 'selected' && (
          <>
            <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
              <ImageFrame src={d.previewUrl} alt="Preview sel darah" className="aspect-[324/279] w-full max-w-[324px] shrink-0" />
              <div className="min-w-0">
                <p className="break-words font-display text-[clamp(28px,3.4vw,43px)] text-brand-dark">
                  {d.file.name.replace(/\.[^.]+$/, '')}
                </p>
                <p className="mt-2 max-w-[407px] text-[13.5px] leading-relaxed tracking-[2px] text-muted">
                  Pastikan foto yang diunggah merupakan penampangan sel darah, foto jelas, dan tidak blur atau rusak
                </p>
              </div>
            </div>
            <ErrorAlert message={d.error} />
            <div className="mt-6 flex flex-wrap justify-end gap-4">
              <Button onClick={d.reset}>Ganti gambar</Button>
              <Button onClick={d.submit}>Deteksi</Button>
            </div>
          </>
        )}

        {d.status === 'loading' && (
          <div className="grid place-items-center py-2" aria-live="polite">
            <ImageFrame src={d.previewUrl} alt="Gambar sedang diproses" className="aspect-square w-full max-w-[355px]">
              <span className="animate-scan absolute left-0 h-1 w-full bg-brand shadow-[0_0_14px_3px_rgba(105,169,51,0.8)]" />
            </ImageFrame>
          </div>
        )}

        {d.status === 'success' && (() => {
          const v = getVariant(d.result)
          return (
            <>
              <div className="flex flex-col gap-6 md:flex-row md:gap-10">
                <ImageFrame src={d.previewUrl} alt="Gambar yang dianalisis" className="aspect-[324/279] w-full max-w-[324px] shrink-0 self-center md:self-start" />
                <div className="min-w-0 flex-1">
                  <p className={`font-display text-[clamp(32px,3.6vw,43px)] ${v.color}`}>{v.title}</p>
                  <p className="mt-2 max-w-[476px] text-[13.5px] leading-relaxed tracking-[2px] text-muted">{v.text}</p>
                  {v.showScore && (
                    <>
                      <p className="mb-3 mt-8 font-display text-[clamp(24px,2.6vw,32px)] text-brand-dark">Confidence Score</p>
                      <ConfidenceBar value={d.result.confidence} />
                    </>
                  )}
                </div>
              </div>
              <div className="mt-6 flex flex-wrap justify-end gap-4">
                <Button variant="outline" onClick={d.reset}>Unggah lagi</Button>
                <Button as={Link} to="/">Beranda</Button>
              </div>
            </>
          )
        })()}
      </section>

      {d.status === 'success' && (
        <Disclaimer>
          Hasil prediksi bukan diagnosis tenaga medis harap konsultasi ke pihak medis untuk menindaklanjuti
        </Disclaimer>
      )}
      {d.status !== 'success' && (
        <Disclaimer>Hasil prediksi hanya untuk keperluan pembelajaran dan bukan pengganti diagnosis tenaga medis.</Disclaimer>
      )}
    </main>
  )
}
