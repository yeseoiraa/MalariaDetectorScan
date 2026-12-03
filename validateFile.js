export const ACCEPTED_TYPES = ['image/jpeg', 'image/png']
export const MAX_SIZE_MB = 5

// Mengembalikan pesan error (string) atau null kalau valid.
// Samakan batasannya dengan backend.
export function validateFile(file) {
  if (!file) return 'Pilih gambar terlebih dahulu.'
  if (!ACCEPTED_TYPES.includes(file.type)) return 'Format file harus JPG atau PNG.'
  if (file.size > MAX_SIZE_MB * 1024 * 1024) return `Ukuran file maksimal ${MAX_SIZE_MB} MB.`
  return null
}
