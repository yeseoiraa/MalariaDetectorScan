"""Loader model + inferensi.

Semua asumsi yang bisa beda antar notebook training dijadikan konfigurasi (env var),
supaya cukup diubah tanpa mengedit kode:

  MODEL_PATH       lokasi file .keras           (default: <root repo>/best_malaria_model.keras)
  SIGMOID_ONE_IS   "Parasitized" | "Uninfected" kelas yang dimaksud output sigmoid ~ 1
                   (default: Parasitized). Kalau di training memakai folder alfabetis
                   (Parasitized=0, Uninfected=1), isi "Uninfected".
  RESCALE          "auto" | "true" | "false"    bagi 255 di preprocessing?
                   auto = tidak dibagi bila model sudah punya layer Rescaling.
"""
import logging
import os
import threading
from pathlib import Path

import numpy as np

log = logging.getLogger("malaria.model")

BASE_DIR = Path(__file__).resolve().parent.parent
# Di Vercel tidak ada TensorFlow, jadi otomatis pakai versi .tflite
_DEFAULT_MODEL = "best_malaria_model.tflite" if os.getenv("VERCEL") else "best_malaria_model.keras"
MODEL_PATH = Path(os.getenv("MODEL_PATH", BASE_DIR / _DEFAULT_MODEL))
SIGMOID_ONE_IS = os.getenv("SIGMOID_ONE_IS", "Parasitized").strip().capitalize()
RESCALE = os.getenv("RESCALE", "auto").strip().lower()

if SIGMOID_ONE_IS not in ("Parasitized", "Uninfected"):
    raise ValueError("SIGMOID_ONE_IS harus 'Parasitized' atau 'Uninfected'")
if RESCALE not in ("auto", "true", "false"):
    raise ValueError("RESCALE harus 'auto', 'true', atau 'false'")

# State model (diisi oleh load())
model = None
input_size: tuple[int, int] = (128, 128)
rescale: bool = True
load_error: str | None = None


class ModelNotReady(RuntimeError):
    pass


class _TFLiteModel:
    """Model .tflite untuk server hemat RAM, dengan antarmuka mirip model Keras."""

    layers: tuple = ()  # hasil konversi tidak punya layer Rescaling (aslinya juga tidak)

    def __init__(self, path: Path):
        try:
            from ai_edge_litert.interpreter import Interpreter
        except ImportError:
            import tensorflow as tf

            Interpreter = tf.lite.Interpreter
        self._interpreter = Interpreter(model_path=str(path))
        self._interpreter.allocate_tensors()
        self._in = self._interpreter.get_input_details()[0]
        self._out = self._interpreter.get_output_details()[0]["index"]
        self._lock = threading.Lock()  # interpreter tidak aman dipakai bersamaan
        self.input_shape = tuple(int(v) for v in self._in["shape"])

    def predict(self, x, verbose=0):
        with self._lock:
            self._interpreter.set_tensor(self._in["index"], x)
            self._interpreter.invoke()
            return self._interpreter.get_tensor(self._out)


def _is_lfs_pointer(path: Path) -> bool:
    with open(path, "rb") as f:
        return f.read(40).startswith(b"version https://git-lfs")


def _has_rescaling_layer(m) -> bool:
    """Cari layer Rescaling/Normalization (termasuk di dalam sub-model)."""
    for layer in m.layers:
        if layer.__class__.__name__ in ("Rescaling", "Normalization"):
            return True
        if hasattr(layer, "layers") and _has_rescaling_layer(layer):
            return True
    return False


def load() -> None:
    """Muat model. Tidak melempar error: kegagalan disimpan di `load_error`
    supaya /health bisa melaporkannya dengan jujur."""
    global model, input_size, rescale, load_error
    try:
        if not MODEL_PATH.exists():
            raise FileNotFoundError(f"File model tidak ditemukan: {MODEL_PATH}")
        if _is_lfs_pointer(MODEL_PATH):
            raise RuntimeError(
                f"{MODEL_PATH.name} hanya pointer Git LFS (bukan model asli). "
                "Jalankan `git lfs pull`, atau salin file .keras asli ke lokasi ini."
            )

        if MODEL_PATH.suffix == ".tflite":
            m = _TFLiteModel(MODEL_PATH)
        else:
            import tensorflow as tf  # import di sini agar error TF tertangkap

            m = tf.keras.models.load_model(MODEL_PATH, compile=False)

        shape = m.input_shape  # (None, H, W, C)
        if isinstance(shape, list):
            shape = shape[0]
        h, w = shape[1], shape[2]
        if h is None or w is None:
            raise RuntimeError(f"Ukuran input model tidak tetap: {shape}")

        has_rescaling = _has_rescaling_layer(m)
        use_rescale = (not has_rescaling) if RESCALE == "auto" else RESCALE == "true"

        model, input_size, rescale, load_error = m, (int(h), int(w)), use_rescale, None
        log.info(
            "Model dimuat: input=%s, rescale(/255)=%s (layer Rescaling di model: %s), sigmoid=1 -> %s",
            input_size, rescale, has_rescaling, SIGMOID_ONE_IS,
        )
    except Exception as e:  # noqa: BLE001
        model, load_error = None, f"{type(e).__name__}: {e}"
        log.error("Gagal memuat model: %s", load_error)


def predict_image(image_array: np.ndarray) -> dict:
    if model is None:
        raise ModelNotReady(load_error or "Model belum dimuat")

    out = np.asarray(model.predict(image_array, verbose=0)).reshape(-1)

    if out.size == 1:
        # sigmoid: out = peluang kelas SIGMOID_ONE_IS
        p_one = float(out[0])
        p_parasitized = p_one if SIGMOID_ONE_IS == "Parasitized" else 1.0 - p_one
    elif out.size == 2:
        # softmax 2 unit, urutan alfabetis: [Parasitized, Uninfected]
        p_parasitized = float(out[0])
    else:
        raise RuntimeError(f"Bentuk output model tidak didukung: {out.shape}")

    if p_parasitized >= 0.5:
        label, confidence = "Parasitized", p_parasitized
    else:
        label, confidence = "Uninfected", 1.0 - p_parasitized

    return {
        "label": label,
        "confidence": float(confidence),          # peluang kelas yang diprediksi
        "probability_parasitized": float(p_parasitized),
    }
