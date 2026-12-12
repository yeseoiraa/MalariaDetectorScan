---
title: MalariaScanDetector
emoji: 🦠
colorFrom: blue
colorTo: green
sdk: docker
app_port: 7860
pinned: false
---

# MalariaScanDetector

Aplikasi berbasis Machine Learning untuk mendeteksi sel darah yang terinfeksi malaria melalui citra mikroskop.

Sistem mengklasifikasikan citra ke dalam dua kategori:
- **Parasitized**: Sel darah terindikasi terinfeksi parasit malaria.
- **Uninfected**: Sel darah tidak terindikasi terinfeksi parasit malaria.

## Teknologi yang Digunakan

### Frontend
- React
- Vite
- Tailwind CSS v4
- React Router

### Backend
- Python 3.12
- FastAPI
- Uvicorn
- NumPy
- Pillow

### Machine Learning
- Convolutional Neural Network (CNN)
- TensorFlow Lite
- `ai-edge-litert`

### Deployment
- Docker
- Hugging Face Spaces

## Struktur Project

```text
MalariaScanDetector/
│
├── backend/
│   ├── main.py
│   ├── model.py
│   ├── preprocessing.py
│   ├── llm.py
│   └── requirements-deploy.txt
│
├── src/
├── public/
├── Dockerfile
├── best_malaria_model.tflite
├── package.json
├── package-lock.json
├── vite.config.js
├── index.html
├── .env.production
└── README.md
```

## Model Machine Learning

Aplikasi menggunakan model Convolutional Neural Network (CNN) yang telah dilatih untuk mengklasifikasikan citra sel darah ke dalam kategori Parasitized dan Uninfected.

Model yang digunakan untuk deployment:

`best_malaria_model.tflite`

Model disimpan di direktori utama project dan dimuat oleh backend melalui konfigurasi:

```text
MODEL_PATH=/app/best_malaria_model.tflite
```

Model menggunakan format TensorFlow Lite agar proses inferensi dapat dijalankan menggunakan runtime LiteRT.

## Fitur Aplikasi

1. **Image Upload**  
   Pengguna dapat mengunggah citra sel darah dalam format JPG atau PNG.

2. **Malaria Detection**  
   Sistem melakukan preprocessing citra dan klasifikasi menggunakan model CNN.

3. **Prediction Result**  
   Menampilkan hasil klasifikasi Parasitized atau Uninfected beserta tingkat confidence.

4. **Prediction Explanation**  
   Menyediakan penjelasan tambahan melalui integrasi Large Language Model (LLM), jika API key telah dikonfigurasi.

5. **API Documentation**  
   Dokumentasi endpoint backend tersedia melalui FastAPI Swagger UI.

## API Endpoints

| Endpoint | Method | Fungsi |
|---|---|---|
| `/` | GET | Menampilkan aplikasi frontend |
| `/health` | GET | Memeriksa status backend dan model |
| `/predict` | POST | Melakukan klasifikasi citra |
| `/explain` | POST | Menghasilkan penjelasan hasil prediksi |
| `/docs` | GET | Dokumentasi API FastAPI |

### Prediction API

Endpoint:

`POST /predict`

Parameter:
- `file`: Citra sel darah berformat JPG atau PNG.
- Ukuran maksimum file: 5 MB.

Contoh respons:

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

Keterangan:
- `label`: Kelas hasil prediksi.
- `confidence`: Tingkat keyakinan terhadap kelas yang diprediksi.
- `probability_parasitized`: Probabilitas citra termasuk kelas Parasitized.

## Deployment

Project ini menggunakan Docker untuk menjalankan frontend React dan backend FastAPI dalam satu container.

Dockerfile melakukan beberapa tahapan:

1. Menginstal dependency frontend.
2. Melakukan build aplikasi React menggunakan Vite.
3. Menginstal dependency backend Python.
4. Memuat model TensorFlow Lite.
5. Menjalankan FastAPI menggunakan Uvicorn.
6. Menyajikan frontend dan API melalui satu port.

### Hugging Face Spaces Configuration

Space menggunakan konfigurasi berikut:

- SDK: Docker
- Application Port: 7860
- Model Runtime: TensorFlow Lite / LiteRT
- Backend Server: FastAPI
- Frontend Server: React build served by FastAPI

### Environment Variables

| Variable | Default | Description |
|---|---|---|
| `MODEL_PATH` | `/app/best_malaria_model.tflite` | Lokasi file model |
| `SIGMOID_ONE_IS` | `Parasitized` | Kelas yang direpresentasikan output sigmoid mendekati 1 |
| `RESCALE` | `auto` | Pengaturan normalisasi citra |
| `PORT` | `7860` | Port aplikasi |
| `LLM_API_KEY` | Tidak diatur | API key untuk fitur penjelasan AI |
| `LLM_MODEL` | Sesuai konfigurasi backend | Model LLM yang digunakan |
| `LLM_BASE_URL` | Sesuai konfigurasi backend | Endpoint penyedia LLM |

API key harus disimpan sebagai Secret pada pengaturan Hugging Face Space dan tidak boleh dimasukkan ke dalam source code atau repository publik.

## Local Development

Untuk menjalankan aplikasi secara lokal, diperlukan:

- Python
- Node.js
- npm

### Install Dependencies

Backend:

```bash
python -m venv .venv
```

Windows:

```bash
.venv\Scripts\activate
```

Mac/Linux:

```bash
source .venv/bin/activate
```

Install dependency backend:

```bash
pip install -r backend/requirements.txt
```

Frontend:

```bash
npm install
```

### Run Application

Mode development:

```bash
npm run dev:all
```

Frontend dapat diakses melalui:

`http://localhost:5173`

Backend dapat diakses melalui:

`http://localhost:8000`

Dokumentasi API:

`http://localhost:8000/docs`

### Production Mode

Untuk membangun frontend dan menjalankan backend dalam satu server:

```bash
npm start
```

Aplikasi dapat diakses melalui:

`http://localhost:8000`

## Limitations and Disclaimer

Hasil klasifikasi merupakan keluaran eksperimen Machine Learning untuk tujuan edukasi dan demonstrasi teknologi.

Hasil prediksi tidak dimaksudkan sebagai pengganti pemeriksaan laboratorium, diagnosis medis, maupun konsultasi dengan tenaga kesehatan profesional.

## Project Information

**MalariaScanDetector**  
CNN-Based Malaria Cell Image Classification

Frontend: React + Vite  
Backend: FastAPI  
Model: TensorFlow Lite  
Deployment: Hugging Face Spaces
