# MalariaScanDetector

Deteksi sel darah **Parasitized / Uninfected** dari citra mikroskop.
Frontend: React + Vite + Tailwind v4 + React Router. Backend: FastAPI + TensorFlow/Keras (CNN).

```
.
├── src/                  # frontend (components, pages, hooks, services, utils)
├── public/               # aset statis (taruh hero-mosquito.png di sini)
├── backend/              # FastAPI: main.py, model.py, preprocessing.py, check_model.py
├── best_malaria_model.keras   # <- model ASLI (lihat bagian "Model" di bawah)
├── .env.example          # contoh konfigurasi frontend (salin jadi .env)
├── .vscode/              # tombol "Jalankan Semua" (Ctrl+Shift+B)
└── package.json
```

## 1. Model (WAJIB, sumber masalah paling umum)

File `best_malaria_model.keras` (±40 MB) dilacak Git LFS. **Download ZIP dari GitHub tidak menyertakan file aslinya**,
hanya file teks kecil (pointer ±133 byte), jadi backend tidak bisa memuat model.

Pilih salah satu:
- `git lfs install` lalu `git clone <repo>` (atau `git lfs pull` di repo yang sudah di-clone), **atau**
- salin file `.keras` asli dari Colab/notebook ke root repo (sejajar `package.json`), **atau**
- taruh di tempat lain dan set `MODEL_PATH=/path/ke/best_malaria_model.keras`.

Cek: `GET http://localhost:8000/health` harus `200` dan `"model": "loaded"`. Kalau `503`, pesan errornya menjelaskan sebabnya.

## 2. Cara menjalankan (pilih salah satu)

### Windows, paling cepat (versi zip "lengkap" sudah berisi model)
1. Ekstrak zip, masuk ke folder hasil ekstrak (yang ada `package.json`, `backend`, `src`).
2. Klik dua kali **`setup.bat`** (sekali saja, butuh internet, lama di bagian TensorFlow).
3. Klik dua kali **`jalankan.bat`**, lalu buka http://localhost:5173

Atau lewat terminal / VS Code:

Prasyarat sekali saja:
```bash
python -m venv .venv
.venv\Scripts\activate            # Mac/Linux: source .venv/bin/activate
pip install -r backend/requirements.txt
npm install
cp .env.example .env              # Windows: copy .env.example .env
```
Pastikan juga file model asli ada di root (lihat bagian 1; zip versi "lengkap" sudah menyertakannya).

### A. VS Code, satu klik (paling gampang)
1. Buka folder proyek di VS Code (`File > Open Folder`), install ekstensi yang direkomendasikan (Python).
2. `Ctrl+Shift+P` -> **Python: Select Interpreter** -> pilih `.venv`.
3. Tekan **`Ctrl+Shift+B`** (Mac: `Cmd+Shift+B`) -> **Jalankan Semua**.
   Dua terminal terbuka otomatis: backend (`:8000`) dan frontend (`:5173`).
4. Buka http://localhost:5173

Berhenti: klik ikon tempat sampah di kedua terminal, atau `Ctrl+C` di masing-masing.

### B. Satu perintah di terminal (dev, auto-reload)
```bash
npm run dev:all        # backend + frontend sekaligus, buka http://localhost:5173
```
Terminal harus sudah memakai `.venv` (VS Code otomatis mengaktifkannya).

### C. Satu server saja (tanpa Vite)
```bash
npm start              # build frontend lalu jalankan backend, buka http://localhost:8000
```
Backend menyajikan frontend hasil build, jadi UI dan API ada di satu alamat. Cocok untuk demo dan deploy.
Setelah mengubah kode frontend, jalankan `npm start` lagi (atau `npm run build`).

Cek kesehatan backend: http://localhost:8000/health harus `"model": "loaded"`. Dokumentasi API: http://localhost:8000/docs

## 3. Backend: konfigurasi & diagnosa

### Konfigurasi backend (env var, opsional)

| Variabel | Default | Fungsi |
|---|---|---|
| `MODEL_PATH` | `<root>/best_malaria_model.keras` | lokasi model |
| `SIGMOID_ONE_IS` | `Parasitized` | kelas yang dimaksud output sigmoid ≈ 1 |
| `RESCALE` | `auto` | `auto` / `true` / `false`: bagi 255 atau tidak |
| `CORS_ORIGINS` | `localhost:5173, 127.0.0.1:5173, localhost:3000` | daftar origin frontend (pisah koma), tambahkan domain saat deploy |

Ukuran input (mis. 128×128) dibaca otomatis dari model.

### Kalau hasil prediksi masih salah: jalankan diagnosa

```bash
python -m backend.check_model --data path/ke/cell_images
```

`--data` = folder dataset yang berisi subfolder `Parasitized/` dan `Uninfected/`.
Script menguji kombinasi interpolasi × bagi-255 × mapping label, lalu menampilkan setelan terbaik, mis.:

```
Terbaik: akurasi 100.0% ... sigmoid=1 -> Uninfected
  SIGMOID_ONE_IS=Uninfected  RESCALE=true
```

Terapkan, lalu jalankan ulang backend:

```bash
SIGMOID_ONE_IS=Uninfected uvicorn backend.main:app --reload     # Windows PowerShell: $env:SIGMOID_ONE_IS="Uninfected"
```

Penyebab umum: `image_dataset_from_directory` / `flow_from_directory` mengurutkan kelas **alfabetis**
(`Parasitized=0`, `Uninfected=1`), jadi output sigmoid ≈ 1 berarti **Uninfected**. Cek `class_names` / `class_indices` di notebook.
Preprocessing di `backend/preprocessing.py` harus sama dengan di notebook (ukuran, interpolasi, normalisasi).

## 4. Konfigurasi frontend (.env)

- `VITE_API_URL`  : URL backend untuk mode dev (default `http://localhost:8000`)
- `VITE_USE_MOCK` : `false` = pakai backend asli. **`true` = hasil ACAK (demo UI)**; akan muncul banner kuning di halaman deteksi.

Setelah mengubah `.env`, **restart** server dev. Build produksi memakai `.env.production` (API lewat URL relatif).

### Trik tes mode mock (ubah nama file gambar)
- nama mengandung `error`   -> simulasi server gagal
- nama mengandung `invalid` -> hasil "Bukan Citra Sel Darah"
- nama mengandung `ragu`    -> hasil "Kurang Yakin" (confidence 55%)

## Kontrak API

`POST /predict` (multipart, field `file`, JPG/PNG, maks 4 MB)

```json
{
  "success": true,
  "label": "Parasitized",
  "confidence": 0.97,
  "probability_parasitized": 0.97,
  "message": "Prediction completed",
  "disclaimer": "..."
}
```

- `confidence` = peluang kelas yang **diprediksi** (ini yang ditampilkan di UI).
- `probability_parasitized` = peluang kelas Parasitized.
- Error: `{ "detail": "<pesan>" }` dengan status 400 / 413 / 500 / 503.

## Aset yang masih perlu di-export dari Figma
- `public/hero-mosquito.png` (frame homepage, layer "image 4")
- logo, ikon (image 5/6/7, image 13, Arrow 1, image-plus), lalu ganti di `src/components/Icons.jsx`

## Catatan
Hasil prediksi adalah eksperimen machine learning untuk pembelajaran, **bukan diagnosis medis**.

## Penjelasan AI (LLM, opsional)

Tombol "Jelaskan hasil ini" memanggil `POST /explain` (`backend/llm.py`). CNN tetap yang menentukan label.
Set variabel ini di terminal **backend** sebelum menjalankannya (file `.env` tidak dibaca oleh Python):

```bash
export LLM_API_KEY=...                # Windows PowerShell: $env:LLM_API_KEY="..."
export LLM_MODEL=gemini-3.5-flash-lite     # opsional
export LLM_BASE_URL=...               # opsional, penyedia lain yang kompatibel OpenAI
```

Jangan taruh key di `VITE_*` atau commit ke GitHub.
