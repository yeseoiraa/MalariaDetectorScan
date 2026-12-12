from io import BytesIO

import numpy as np
from PIL import Image

# Keras (image_dataset_from_directory / load_img default) memakai interpolasi bilinear.
# Pipeline inferensi harus SAMA dengan saat training, jadi pakai BILINEAR (bukan NEAREST).
DEFAULT_RESAMPLE = Image.Resampling.BILINEAR


def preprocess_image(
    image_bytes: bytes,
    size: tuple[int, int] = (128, 128),
    rescale: bool = True,
    resample=DEFAULT_RESAMPLE,
) -> np.ndarray:
    """Bytes gambar -> array (1, H, W, 3) float32.

    size    : (tinggi, lebar) sesuai input model.
    rescale : True  -> bagi 255 (model dilatih dengan gambar 0..1)
              False -> biarkan 0..255 (model sudah punya layer Rescaling di dalamnya)
    """
    image = Image.open(BytesIO(image_bytes)).convert("RGB")
    height, width = size
    image = image.resize((width, height), resample)  # PIL: (lebar, tinggi)

    arr = np.asarray(image, dtype=np.float32)
    if rescale:
        arr = arr / 255.0
    return np.expand_dims(arr, axis=0)
