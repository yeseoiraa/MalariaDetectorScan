
from pathlib import Path
import numpy as np
import tensorflow as tf

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "best_malaria_model.keras"

# Load CNN model
model = tf.keras.models.load_model(
    MODEL_PATH,
    compile=False
)

def predict_image(image_array: np.ndarray) -> dict:
    prediction = model.predict(image_array, verbose=0)

    # Output sigmoid untuk kelas 1 (Parasitized)
    probability = float(prediction[0][0])

    if probability >= 0.5:
        predicted_class = "Parasitized"
        confidence = probability
    else:
        predicted_class = "Uninfected"
        confidence = 1 - probability

    return {
        "predicted_class": predicted_class,
        "probability": probability,
        "confidence": float(confidence)
    }
