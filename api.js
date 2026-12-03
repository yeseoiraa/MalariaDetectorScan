const API_URL = import.meta.env.VITE_API_URL ?? ''
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const TIMEOUT_MS = 60_000 // server tier gratis bisa cold start

export class ApiError extends Error {}

// Di bawah ambang ini hasil dianggap "kurang yakin" (sigmoid dekat 0.5)
export const LOW_CONFIDENCE = 0.7

/**
 * Kontrak (DRAFT, konfirmasi dengan tim backend):
 *   POST {API_URL}/predict   multipart/form-data, field "file"
 *   200 -> { label: "Parasitized" | "Uninfected", probability: number (0..1) }
 *   4xx/5xx -> { detail: string }
 *
 * `probability` diasumsikan = peluang kelas yang diprediksi (confidence).
 * Kalau backend mengirim output sigmoid mentah (peluang Parasitized),
 * ubah di normalize(): confidence = label === 'Parasitized' ? p : 1 - p
 */
function normalize(data) {
  const label = data.label
  // Backend boleh mengirim label "Invalid" untuk gambar yang bukan sel darah
  if (label === 'Invalid') return { label: 'Invalid', confidence: 0 }

  const confidence = Number(data.probability)
  if (!['Parasitized', 'Uninfected'].includes(label) || Number.isNaN(confidence)) {
    throw new ApiError('Format respons dari server tidak sesuai.')
  }
  return { label, confidence: Math.min(Math.max(confidence, 0), 1) }
}

async function mockPredict(file) {
  await new Promise((r) => setTimeout(r, 2200))
  // trik testing: nama file mengandung "error" -> simulasi gagal
  if (file.name.toLowerCase().includes('error')) {
    throw new ApiError('Server sedang bermasalah. Coba lagi nanti.')
  }
  // trik testing lain: "invalid" -> bukan sel darah, "ragu" -> confidence rendah
  if (file.name.toLowerCase().includes('invalid')) return normalize({ label: 'Invalid' })
  if (file.name.toLowerCase().includes('ragu')) return normalize({ label: 'Parasitized', probability: 0.55 })
  const parasitized = Math.random() > 0.5
  return normalize({
    label: parasitized ? 'Parasitized' : 'Uninfected',
    probability: 0.6 + Math.random() * 0.39,
  })
}

export async function predictImage(file) {
  if (USE_MOCK) return mockPredict(file)

  const body = new FormData()
  body.append('file', file)

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const res = await fetch(`${API_URL}/predict`, {
      method: 'POST',
      body,
      signal: controller.signal,
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      // 415/422 dengan pesan string = backend menolak gambar (bukan sel darah / file rusak).
      // Catatan: 422 bawaan FastAPI untuk request salah bentuk berisi detail berupa array, jadi tidak ikut.
      if ((res.status === 415 || res.status === 422) && typeof err.detail === 'string') {
        return { label: 'Invalid', confidence: 0 }
      }
      throw new ApiError(typeof err.detail === 'string' ? err.detail : `Terjadi kesalahan (${res.status}).`)
    }
    return normalize(await res.json())
  } catch (e) {
    if (e instanceof ApiError) throw e
    if (e.name === 'AbortError') throw new ApiError('Server terlalu lama merespons. Coba lagi.')
    throw new ApiError('Tidak dapat terhubung ke server.')
  } finally {
    clearTimeout(timer)
  }
}
