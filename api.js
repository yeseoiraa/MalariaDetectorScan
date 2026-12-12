const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/+$/, '')
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const TIMEOUT_MS = 60_000 // server tier gratis bisa cold start

// Dipakai UI untuk menampilkan banner "Mode Demo" supaya hasil acak tidak disangka hasil model asli.
export const IS_MOCK = USE_MOCK
if (USE_MOCK) {
  console.warn('[MalariaScan] VITE_USE_MOCK=true -> hasil deteksi ACAK (bukan dari model). Set false untuk pakai backend.')
}

export class ApiError extends Error {}

// Di bawah ambang ini hasil dianggap "kurang yakin" (sigmoid dekat 0.5)
export const LOW_CONFIDENCE = 0.7

/**
 * Kontrak dengan backend (backend/main.py):
 *   POST {API_URL}/predict   multipart/form-data, field "file"
 *   200 -> {
 *     label: "Parasitized" | "Uninfected",
 *     confidence: number (0..1),            // peluang kelas yang DIPREDIKSI
 *     probability_parasitized: number (0..1) // peluang kelas Parasitized
 *   }
 *   4xx/5xx -> { detail: string }
 *
 * PENTING: yang ditampilkan di UI adalah `confidence` (peluang kelas terprediksi),
 * bukan `probability_parasitized`. Kalau yang dipakai peluang Parasitized,
 * prediksi Uninfected akan tampil dengan confidence rendah (mis. 5% padahal yakin 95%).
 */
function normalize(data) {
  const label = data.label ?? data.predicted_class
  // Backend boleh mengirim label "Invalid" untuk gambar yang bukan sel darah
  if (label === 'Invalid') return { label: 'Invalid', confidence: 0 }

  const confidence = Number(data.confidence)
  if (!['Parasitized', 'Uninfected'].includes(label) || !Number.isFinite(confidence)) {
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
  if (file.name.toLowerCase().includes('ragu')) return normalize({ label: 'Parasitized', confidence: 0.55 })
  const parasitized = Math.random() > 0.5
  return normalize({
    label: parasitized ? 'Parasitized' : 'Uninfected',
    confidence: 0.6 + Math.random() * 0.39,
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

export async function explainResult({ label, confidence }) {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 800))
    return `[Contoh, bukan dari LLM] Model mengelompokkan gambar ini sebagai ${label}. Confidence score menunjukkan seberapa condong model ke kelas itu, bukan kepastian medis.`
  }
  let res
  try {
    res = await fetch(`${API_URL}/explain`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ label, confidence }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch {
    throw new ApiError('Tidak dapat terhubung ke server.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.explanation) {
    throw new ApiError(typeof data.detail === 'string' ? data.detail : 'Penjelasan belum bisa dibuat.')
  }
  return data.explanation
}
