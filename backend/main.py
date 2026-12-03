
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import UnidentifiedImageError

from backend.preprocessing import preprocess_image
from backend.model import predict_image


app = FastAPI(
    title="Malaria Detection API",
    description="CNN-based Malaria Cell Image Classification API",
    version="1.0.0"
)



app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.get("/")
def home():
    return {
        "message": "Malaria Detection API is running",
        "status": "OK"
    }



@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model": "loaded"
    }



@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    
    if file.content_type not in [
        "image/jpeg",
        "image/png"
    ]:
        raise HTTPException(
            status_code=400,
            detail="File harus berupa JPG, JPEG, atau PNG"
        )

   
    try:
        image_bytes = await file.read()

        if not image_bytes:
            raise HTTPException(
                status_code=400,
                detail="File gambar kosong"
            )

        if len(image_bytes) > 10 * 1024 * 1024:
            raise HTTPException(
                status_code=413,
                detail="Ukuran gambar maksimal 10 MB"
            )

        processed_image = preprocess_image(image_bytes)

        result = predict_image(processed_image)

        return {
            "success": True,
            "predicted_class": result["predicted_class"],
            "probability": result["probability"],
            "confidence": result["confidence"],
            "message": "Prediction completed",
            "disclaimer": "Hasil prediksi merupakan eksperimen machine learning dan bukan diagnosis medis."
        }

    except HTTPException:
        raise


    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Gambar tidak valid atau tidak dapat dibaca"
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Terjadi kesalahan saat memproses gambar"
        )
