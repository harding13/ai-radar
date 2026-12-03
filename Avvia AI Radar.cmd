@echo off
rem Primo avvio dopo aver estratto lo zip: sblocca i file scaricati, crea il collegamento "AI Radar" e apre l'app.
rem Dalle volte successive basta il collegamento "AI Radar" (che si puo' fissare sulla barra delle applicazioni).
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-ChildItem -LiteralPath '%~dp0.' -Recurse -File | Unblock-File" >nul 2>&1
start "" powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "%~dp0server.ps1"
