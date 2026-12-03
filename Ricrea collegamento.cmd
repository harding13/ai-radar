@echo off
rem Ricrea il collegamento "AI Radar" (serve solo se sposti la cartella)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0crea-collegamento.ps1"
pause
