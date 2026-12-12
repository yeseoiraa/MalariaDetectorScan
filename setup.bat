@echo off
cd /d "%~dp0"
echo === Setup MalariaScanDetector ===
if not exist .venv python -m venv .venv
call .venv\Scripts\activate.bat
pip install -r backend\requirements.txt
if not exist .env copy .env.example .env
call npm install
echo.
echo Selesai. Selanjutnya klik dua kali jalankan.bat
pause
