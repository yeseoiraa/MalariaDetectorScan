@echo off
cd /d "%~dp0"
call .venv\Scripts\activate.bat
echo Buka http://localhost:5173 di browser. Tekan Ctrl+C untuk berhenti.
call npm run dev:all
pause
