"""Diagnosa model: cek asumsi preprocessing & mapping label terhadap data asli.

Jalankan dari root repo (folder yang berisi `backend/`):

    python -m backend.check_model --data path/ke/cell_images

`--data` = folder dataset yang punya subfolder `Parasitized/` dan `Uninfected/`
(dataset NIH malaria cell_images). Pakai gambar yang BELUM dipakai training kalau bisa.

Script mencoba kombinasi (interpolasi x bagi-255) dan menghitung akurasi untuk dua
kemungkinan mapping label. Kombinasi dengan akurasi tertinggi = pipeline yang cocok
dengan saat training.
"""
import argparse
import random
from pathlib import Path

from PIL import Image

from backend import model as ml
from backend.preprocessing import preprocess_image

EXTS = {".png", ".jpg", ".jpeg"}


def sample(folder: Path, n: int, seed: int):
    files = sorted(p for p in folder.iterdir() if p.suffix.lower() in EXTS)
    random.Random(seed).shuffle(files)
    return files[:n]


def p_one(x) -> float:
    """Output mentah model (sigmoid) untuk satu gambar."""
    import numpy as np

    out = np.asarray(ml.model.predict(x, verbose=0)).reshape(-1)
    return float(out[0])  # untuk softmax 2 unit: indeks 0 = Parasitized (alfabetis)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", help="folder berisi Parasitized/ dan Uninfected/")
    ap.add_argument("-n", type=int, default=50, help="jumlah gambar per kelas (default 50)")
    ap.add_argument("--seed", type=int, default=0)
    args = ap.parse_args()

    ml.load()
    if ml.model is None:
        raise SystemExit(f"GAGAL memuat model: {ml.load_error}")

    m = ml.model
    print(f"\nFile model     : {ml.MODEL_PATH}")
    print(f"input_shape    : {m.input_shape}")
    print(f"output_shape   : {m.output_shape}")
    print(f"layer awal     : {[l.__class__.__name__ for l in m.layers[:6]]}")
    print(f"Terdeteksi     : rescale(/255) di preprocessing = {ml.rescale} "
          f"(RESCALE={ml.RESCALE}), sigmoid=1 -> {ml.SIGMOID_ONE_IS}")
    print("Catatan        : kalau model dibuat dari MobileNet/ResNet/EfficientNet dkk, cek apakah "
          "notebook memanggil preprocess_input; kalau iya, itu harus ditiru di preprocessing.py.")

    if not args.data:
        print("\n(Beri --data untuk tes akurasi per kombinasi.)")
        return

    root = Path(args.data)
    par, uni = root / "Parasitized", root / "Uninfected"
    if not par.is_dir() or not uni.is_dir():
        raise SystemExit("Folder --data harus berisi subfolder 'Parasitized' dan 'Uninfected'.")

    data = [(p, 1) for p in sample(par, args.n, args.seed)] + [(p, 0) for p in sample(uni, args.n, args.seed)]
    # label 1 = Parasitized (kebenaran), 0 = Uninfected
    raw = {p: p.read_bytes() for p, _ in data}

    print(f"\nMenguji {len(data)} gambar ({args.n} per kelas)...\n")
    print(f"{'interpolasi':<10} {'/255':<6} {'akurasi (1=Parasitized)':<26} {'akurasi (1=Uninfected)':<26}")
    print("-" * 70)

    best = None
    h, w = ml.input_size
    for name, resample in (("BILINEAR", Image.Resampling.BILINEAR), ("NEAREST", Image.Resampling.NEAREST)):
        for rs in (True, False):
            correct_a = correct_b = 0
            for p, truth in data:
                x = preprocess_image(raw[p], size=(h, w), rescale=rs, resample=resample)
                s = p_one(x)
                correct_a += int((s >= 0.5) == bool(truth))        # sigmoid 1 = Parasitized
                correct_b += int((s < 0.5) == bool(truth))         # sigmoid 1 = Uninfected
            acc_a, acc_b = correct_a / len(data), correct_b / len(data)
            print(f"{name:<10} {str(rs):<6} {acc_a:<26.1%} {acc_b:<26.1%}")
            for acc, mapping in ((acc_a, "Parasitized"), (acc_b, "Uninfected")):
                if best is None or acc > best[0]:
                    best = (acc, name, rs, mapping)

    acc, name, rs, mapping = best
    print("\n=== KESIMPULAN ===")
    print(f"Terbaik: akurasi {acc:.1%} dengan interpolasi={name}, rescale(/255)={rs}, sigmoid=1 -> {mapping}")
    if acc < 0.8:
        print("Akurasi masih rendah di semua kombinasi -> kemungkinan ada langkah preprocessing lain "
              "(preprocess_input bawaan arsitektur, ukuran/crop beda, dll). Cocokkan dengan notebook training.")
    else:
        print("Atur env var sesuai hasil, mis.:")
        print(f"  SIGMOID_ONE_IS={mapping}  RESCALE={'true' if rs else 'false'}")
        if name != "BILINEAR":
            print("  Interpolasi terbaik NEAREST -> ubah DEFAULT_RESAMPLE di backend/preprocessing.py.")


if __name__ == "__main__":
    main()
