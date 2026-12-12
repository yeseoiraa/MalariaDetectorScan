@echo off
cd /d "%~dp0"
call .venv\Scripts\activate.bat
python -m backend.convert_tflite
pause
