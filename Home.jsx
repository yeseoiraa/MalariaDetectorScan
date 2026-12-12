import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import CellArt from '../components/CellArt.jsx'
import StepCard from '../components/StepCard.jsx'
import StatCard from '../components/StatCard.jsx'
import Footer from '../components/Footer.jsx'
import Disclaimer from '../components/Disclaimer.jsx'
import { UploadIcon, CogIcon, CheckCircleIcon, ArrowRightIcon } from '../components/Icons.jsx'

const wrap = 'mx-auto max-w-6xl px-5'
const h2 = 'font-display text-[clamp(32px,4vw,44px)] leading-tight'

export default function Home() {
  return (
    <main>
      <section className="bg-linear-to-b from-nav to-page">
        <div className={`${wrap} grid items-center gap-10 py-14 md:grid-cols-[1.15fr_1fr] md:py-20`}>
          <div>
            <p className="inline-block rounded-full border border-brand-light bg-white px-4 py-1.5 text-sm">
              Klasifikasi malaria berbasis CNN
            </p>
            <h1 className="mt-5 font-display text-[clamp(40px,5.6vw,68px)] leading-[1.08]">
              Deteksi malaria dari citra sel darah dengan AI
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Unggah gambar sel darah, lalu model CNN akan mengklasifikasikannya sebagai Parasitized atau Uninfected.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as={Link} to="/deteksi">Mulai Deteksi <ArrowRightIcon width="20" height="20" /></Button>
              <Button as={Link} to={{ pathname: '/', hash: '#cara-kerja' }} variant="outline">Lihat Cara Kerja</Button>
            </div>
          </div>
          <CellArt />
        </div>
      </section>

      <section id="tentang-penyakit" className={`${wrap} scroll-mt-24 py-14`}>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className={h2}>Kenapa deteksi dini itu penting?</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Malaria disebabkan oleh parasit <em>Plasmodium</em> yang menginfeksi sel darah merah dan ditularkan melalui gigitan nyamuk <em>Anopheles</em>.
            </p>
          </div>
          <p className="self-center rounded-2xl border-l-4 border-brand-light bg-white p-6 text-lg leading-relaxed text-muted">
            Diagnosis yang cepat dan akurat membantu penanganan lebih dini. Proyek ini mencoba menunjukkan bagaimana <em>Deep Learning</em> dapat membantu mengenali sel yang terinfeksi dari citra mikroskop.
          </p>
        </div>
      </section>

      <section id="cara-kerja" className="scroll-mt-20 bg-white py-14">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>Cara Kerja</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            <StepCard number="01" icon={<UploadIcon />} title="Unggah gambar">
              Pilih gambar sel darah dari perangkatmu, lalu lihat preview-nya sebelum diproses.
            </StepCard>
            <StepCard number="02" icon={<CogIcon />} title="Gambar diproses">
              Model CNN menganalisis pola pada gambar dan menentukan kelas sel tersebut.
            </StepCard>
            <StepCard number="03" icon={<CheckCircleIcon />} title="Lihat hasil">
              Hasil berupa Parasitized atau Uninfected, lengkap dengan confidence score.
            </StepCard>
          </ol>
        </div>
      </section>

      <section id="tentang-model" className={`${wrap} scroll-mt-20 py-14`}>
        <h2 className={`${h2} text-center`}>Bagaimana Model Bekerja?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-muted">
          Model Convolutional Neural Network (CNN) dilatih dari citra sel darah untuk membedakan sel yang terinfeksi malaria dan yang sehat.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <StatCard value="96.30%" label="Akurasi model" />
          <StatCard value="27.558" label="Gambar pada dataset" />
          <StatCard value="2" label="Kelas: Parasitized dan Uninfected" />
        </div>
        <Disclaimer>Hasil prediksi hanya untuk keperluan pembelajaran dan bukan pengganti diagnosis tenaga medis.</Disclaimer>
      </section>

      <Footer />
    </main>
  )
}
