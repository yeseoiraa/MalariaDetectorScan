import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import StepCard from '../components/StepCard.jsx'
import StatCard from '../components/StatCard.jsx'
import Footer from '../components/Footer.jsx'
import { UploadIcon, CogIcon, CheckCircleIcon, AlertIcon, ArrowRightIcon } from '../components/Icons.jsx'

const wrap = 'mx-auto max-w-[1300px] px-6 md:px-[69px]'

export default function Home() {
  return (
    <main>
      {/* HERO. TODO: export "image 4" dari Figma (foto nyamuk) ke public/hero-mosquito.png */}
      <section
        className="relative overflow-hidden bg-[#546b46] bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-mosquito.png')" }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-[#546b46] from-[7%] to-[rgba(163,209,137,0)]" />
        <div className={`${wrap} relative py-16 md:min-h-[700px] md:py-[63px]`}>
          <p className="inline-block rounded-[10px] bg-[#bce698] px-[33px] py-1 text-[clamp(16px,2.4vw,32px)] text-ink">
            Klasifikasi Malaria berbasis CNN
          </p>
          <h1 className="mt-6 max-w-[752px] bg-linear-to-r from-white to-[#469800] to-[143%] bg-clip-text font-display text-[clamp(44px,7.4vw,96px)] leading-[1.04] text-transparent">
            Deteksi Malaria dari Citra Sel Darah dengan AI
          </h1>
          <p className="mt-8 max-w-[631px] text-[clamp(18px,2.5vw,32px)] leading-[1.25] text-white">
            Unggah gambar sel darah, lalu model CNN akan mengklasifikasikannya sebagai Parasitized atau Uninfected
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button as={Link} to="/deteksi" className="gap-3 !rounded-[10px] !px-8 !py-5 !text-[clamp(20px,3vw,40px)] shadow-[0_8px_4px_rgba(0,0,0,0.25)]">
              Mulai Deteksi <ArrowRightIcon />
            </Button>
            <Button
              as={Link}
              to={{ pathname: '/', hash: '#cara-kerja' }}
              variant="outline"
              className="!rounded-[10px] !px-8 !py-5 !text-[clamp(20px,3vw,40px)] !text-[#173200]"
            >
              Lihat Cara Kerja
            </Button>
          </div>
        </div>
      </section>

      {/* KENAPA DETEKSI DINI */}
      <section id="tentang-penyakit" className="bg-section py-12 md:py-14">
        <div className={wrap}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-[clamp(28px,3.3vw,43px)] text-ink">Kenapa deteksi dini itu penting?</h2>
            <span className="bg-[#c9f7b6] px-8 py-2 text-[clamp(14px,1.85vw,24px)] text-[#294c0c]">Tentang Penyakit Malaria</span>
          </div>
          <p className="mt-6 max-w-[1151px] text-[clamp(16px,1.8vw,23px)] leading-[1.7] text-[#5a6f48]">
            Malaria disebabkan oleh parasit Plasmodium yang menginfeksi sel darah merah dan ditularkan melalui gigitan nyamuk Anopheles.
          </p>
          <div className="mt-8 rounded-[10px] border-2 border-[#6c7861] bg-white px-6 py-5 md:px-[47px] md:py-6">
            <p className="text-[clamp(16px,1.95vw,25px)] leading-[1.4] text-[#5a6f48]">
              Diagnosis yang cepat dan akurat membantu penanganan lebih dini. Proyek ini mencoba menunjukkan bagaimana{' '}
              <em>Deep Learning</em> dapat membantu mengenali sel yang terinfeksi dari citra mikroskop.
            </p>
          </div>
        </div>
      </section>

      {/* CARA KERJA */}
      <section id="cara-kerja" className="scroll-mt-28 bg-page py-14 md:py-[68px]">
        <div className={wrap}>
          <h2 className="text-center font-display text-[clamp(44px,6.2vw,80px)] leading-none text-ink [text-shadow:0_8px_4px_rgba(0,0,0,0.25)]">
            Cara Kerja
          </h2>
          <div className="mt-12 grid gap-6 md:mt-[100px] md:grid-cols-3 md:gap-[25px]">
            <StepCard number="01" icon={<UploadIcon />} title="Unggah gambar">
              Pilih gambar sel darah dari perangkatmu, lalu lihat preview-nya sebelum diproses.
            </StepCard>
            <StepCard number="02" icon={<CogIcon />} title="Gambar di proses">
              Model CNN menganalisis pola pada gambar dan menentukan kelas dari sel tersebut.
            </StepCard>
            <StepCard number="03" icon={<CheckCircleIcon />} title="Lihat hasil">
              Hasil berupa Parasitized atau Uninfected, lengkap dengan confidence score.
            </StepCard>
          </div>
        </div>
      </section>

      {/* BAGAIMANA MODEL BEKERJA */}
      <section id="tentang-model" className="scroll-mt-28 bg-section py-14 md:py-[57px]">
        <div className={wrap}>
          <h2 className="text-center font-display text-[clamp(36px,6.2vw,80px)] leading-tight text-ink [text-shadow:0_8px_4px_rgba(0,0,0,0.25)]">
            Bagaimana Model Bekerja?
          </h2>
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-2 md:gap-10">
            <div>
              <h3 className="font-black text-[clamp(26px,3.1vw,40px)] leading-[1.28] tracking-[6px] text-ink">
                Dilatih dari citra sel darah
              </h3>
              <p className="mt-5 max-w-[607px] text-[clamp(15px,1.55vw,20px)] leading-[1.42] tracking-[3px] text-[#4d5346]">
                Model Convolutional Neural Network (CNN) dilatih untuk membedakan sel darah yang terinfeksi malaria dan yang sehat.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <StatCard value="96.30%" label="Akurasi Model" />
              <StatCard value="27.558" label="Gambar pada Dataset" />
              <StatCard value="2" label="Kelas yaitu Parasitized dan Uninfected" className="sm:col-span-2" />
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="bg-page py-14 md:py-[70px]">
        <div className={wrap}>
          <div
            role="note"
            className="mx-auto flex max-w-[1037px] items-center gap-4 rounded-[20px] border border-[#ac0909] bg-[#f7b9b9] px-6 py-5 text-[#ac0909] shadow-[0_4px_4px_rgba(0,0,0,0.15)]"
          >
            <AlertIcon className="shrink-0" />
            <p className="text-[clamp(15px,1.85vw,24px)] leading-[1.45] tracking-[3.6px]">
              Perhatian. Hasil prediksi hanya untuk keperluan pembelajaran dan bukan pengganti diagnosis tenaga medis.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
