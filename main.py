import logging
import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.concurrency import run_in_threadpool
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from PIL import UnidentifiedImageError
from pydantic import BaseModel, Field

from backend import llm
from backend import model as ml
from backend.preprocessing import preprocess_image

logging.basicConfig(level=logging.INFO)

MAX_SIZE_MB = 4  # samakan dengan src/utils/validateFile.js
DISCLAIMER = "Hasil prediksi merupakan eksperimen machine learning dan bukan diagnosis medis."

# Pisahkan dengan koma. Tambahkan domain frontend saat deploy, mis.:
#   CORS_ORIGINS=https://malariascan.vercel.app,http://localhost:5173
ALLOWED_ORIGINS = [
    o.strip()
    for o in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000",
    ).split(",")
    if o.strip()
]


@asynccontextmanager
async def lifespan(_: FastAPI):
    ml.load()  # tidak crash kalau gagal; statusnya terlihat di /health
    yield


app = FastAPI(
    title="Malaria Detection API",
    description="CNN-based Malaria Cell Image Classification API",
    version="1.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Frontend hasil `npm run build` (folder dist/). Kalau ada, backend ikut menyajikannya
# sehingga cukup satu server di http://localhost:8000 (tanpa Vite).
DIST_DIR = Path(__file__).resolve().parent.parent / "dist"
SERVE_FRONTEND = (DIST_DIR / "index.html").exists()

if not SERVE_FRONTEND:

    @app.get("/")
    def home():
        return {"message": "Malaria Detection API is running", "status": "OK"}


@app.get("/health")
def health():
    if ml.model is None:
        raise HTTPException(status_code=503, detail=f"Model belum siap: {ml.load_error}")
    return {
        "status": "healthy",
        "model": "loaded",
        "input_size": list(ml.input_size),
        "rescale_255": ml.rescale,
        "sigmoid_one_is": ml.SIGMOID_ONE_IS,
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if file.content_type not in ("image/jpeg", "image/png"):
        raise HTTPException(status_code=400, detail="File harus berupa JPG, JPEG, atau PNG")

    if ml.model is None:
        raise HTTPException(status_code=503, detail="Model belum siap di server. Hubungi admin.")

    image_bytes = await file.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="File gambar kosong")
    if len(image_bytes) > MAX_SIZE_MB * 1024 * 1024:
        raise HTTPException(status_code=413, detail=f"Ukuran gambar maksimal {MAX_SIZE_MB} MB")

    try:
        x = preprocess_image(image_bytes, size=ml.input_size, rescale=ml.rescale)
        result = await run_in_threadpool(ml.predict_image, x)  # model.predict blocking
    except (UnidentifiedImageError, OSError):
        raise HTTPException(status_code=400, detail="Gambar tidak valid atau tidak dapat dibaca")
    except Exception:  # noqa: BLE001
        logging.getLogger("malaria").exception("Prediksi gagal")
        raise HTTPException(status_code=500, detail="Terjadi kesalahan saat memproses gambar")

    return {
        "success": True,
        "label": result["label"],
        "predicted_class": result["label"],  # alias lama
        "confidence": result["confidence"],
        "probability_parasitized": result["probability_parasitized"],
        "message": "Prediction completed",
        "disclaimer": DISCLAIMER,
    }


class ExplainRequest(BaseModel):
    label: Literal["Parasitized", "Uninfected"]
    confidence: float = Field(ge=0, le=1)


@app.post("/explain")
async def explain(req: ExplainRequest):
    if not llm.is_configured():
        raise HTTPException(status_code=503, detail="Fitur penjelasan AI belum diaktifkan di server.")
    try:
        text = await run_in_threadpool(llm.explain, req.label, req.confidence)
    except Exception:  # noqa: BLE001
        logging.getLogger("malaria").exception("LLM gagal")
        raise HTTPException(status_code=502, detail="Penjelasan AI sedang tidak tersedia. Coba lagi nanti.")
    return {"explanation": text}


if SERVE_FRONTEND:
    app.mount("/assets", StaticFiles(directory=DIST_DIR / "assets"), name="assets")

    # Harus paling bawah: semua GET yang bukan API (/, /deteksi, favicon, dll) diarahkan ke frontend.
    @app.get("/{full_path:path}", include_in_schema=False)
    def frontend(full_path: str):
        candidate = (DIST_DIR / full_path).resolve()
        if full_path and candidate.is_file() and DIST_DIR.resolve() in candidate.parents:
            return FileResponse(candidate)
        return FileResponse(DIST_DIR / "index.html")  # React Router yang menangani rute
