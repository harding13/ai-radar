@echo off
rem Crea sul Desktop uno zip di AI Radar da passare ad altri (senza i tuoi dati)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0crea-pacchetto.ps1"
pause
