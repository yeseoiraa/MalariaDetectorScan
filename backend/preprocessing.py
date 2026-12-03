
from io import BytesIO

import numpy as np
from PIL import Image


def preprocess_image(image_bytes: bytes) -> np.ndarray:

    
    image = Image.open(BytesIO(image_bytes))


    image = image.convert("RGB")

    
    image = image.resize(
        (128, 128),
        Image.Resampling.NEAREST
    )


    image_array = np.asarray(image, dtype=np.float32)


    image_array = image_array / 255.0

    
    image_array = np.expand_dims(image_array, axis=0)

    return image_array
