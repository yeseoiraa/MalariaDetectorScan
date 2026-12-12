"""Konversi model .keras ke .tflite. Jalankan sekali di laptop: python -m backend.convert_tflite"""
import tempfile
from pathlib import Path

import numpy as np
import tensorflow as tf

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "best_malaria_model.keras"
TARGET = ROOT / "best_malaria_model.tflite"


def main():
    model = tf.keras.models.load_model(SOURCE, compile=False)
    with tempfile.TemporaryDirectory() as folder:
        model.export(folder)
        data = tf.lite.TFLiteConverter.from_saved_model(folder).convert()
    TARGET.write_bytes(data)

    # pastikan hasil TFLite sama dengan model asli
    from backend.model import _TFLiteModel

    lite = _TFLiteModel(TARGET)
    rng = np.random.default_rng(0)
    worst = 0.0
    for _ in range(10):
        x = rng.random((1, *model.input_shape[1:]), dtype=np.float32)
        diff = np.abs(model.predict(x, verbose=0) - lite.predict(x)).max()
        worst = max(worst, float(diff))

    print(f"Tersimpan: {TARGET.name} ({TARGET.stat().st_size / 1e6:.1f} MB)")
    print(f"Selisih terbesar dengan model asli: {worst:.6f}")
    print("AMAN" if worst < 1e-3 else "BEDA TERLALU BESAR, jangan di-deploy dulu")


if __name__ == "__main__":
    main()
