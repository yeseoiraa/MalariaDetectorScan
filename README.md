# MalariaScanDetector (Frontend)

React + Vite + Tailwind v4 + React Router.

## Jalankan
```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # hasil di dist/
```

## Env (.env)
- `VITE_API_URL`  : URL backend FastAPI
- `VITE_USE_MOCK` : `true` = tanpa backend, `false` = backend asli

## Trik tes mode mock (ubah nama file gambar)
- nama mengandung `error`   -> simulasi server gagal
- nama mengandung `invalid` -> hasil "Bukan Citra Sel Darah"
- nama mengandung `ragu`    -> hasil "Kurang Yakin" (confidence 55%)

## Aset yang masih perlu di-export dari Figma
- `public/hero-mosquito.png` (frame homepage, layer "image 4")
- logo, ikon (image 5/6/7, image 13, Arrow 1, image-plus), lalu ganti di `src/components/Icons.jsx`
