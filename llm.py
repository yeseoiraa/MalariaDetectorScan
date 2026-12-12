"""Penjelasan hasil klasifikasi memakai LLM (opsional).

CNN tetap yang menentukan label. LLM hanya menjelaskan hasilnya dengan bahasa sederhana.
API key HANYA ada di server, jangan pernah pakai variabel VITE_* untuk key.

  LLM_API_KEY    wajib untuk mengaktifkan fitur
  LLM_BASE_URL   endpoint kompatibel OpenAI (default: Gemini)
  LLM_MODEL      nama model (cek nama terbaru di dokumentasi penyedia)
"""
import json
import os
import urllib.request

DEFAULT_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai/"
DEFAULT_MODEL = "gemini-3.5-flash-lite"

SYSTEM_PROMPT = (
    "Kamu menjelaskan hasil model CNN klasifikasi citra sel darah untuk proyek pembelajaran. "
    "Jawab dalam bahasa Indonesia sederhana, maksimal 90 kata, tanpa markdown. "
    "Jangan mendiagnosis, jangan menyarankan obat atau dosis, dan jangan mengaku melihat gambarnya. "
    "Confidence score adalah output model, bukan peluang orang tersebut sakit. "
    "Hasil Uninfected pada satu gambar tidak menyingkirkan malaria. "
    "Selalu sarankan pemeriksaan tenaga medis, segera bila ada gejala seperti demam."
)


def is_configured() -> bool:
    return bool(os.getenv("LLM_API_KEY"))


def build_payload(label: str, confidence: float) -> dict:
    return {
        "model": os.getenv("LLM_MODEL", DEFAULT_MODEL),
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": f"Hasil klasifikasi: {label}. Confidence: {confidence:.1%}."},
        ],
    }


def explain(label: str, confidence: float) -> str:
    base = os.getenv("LLM_BASE_URL", DEFAULT_BASE_URL).rstrip("/")
    request = urllib.request.Request(
        f"{base}/chat/completions",
        data=json.dumps(build_payload(label, confidence)).encode(),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {os.environ['LLM_API_KEY']}",
        },
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        data = json.load(response)
    text = (data["choices"][0]["message"]["content"] or "").strip()
    if not text:
        raise RuntimeError("Respons LLM kosong")
    return text
