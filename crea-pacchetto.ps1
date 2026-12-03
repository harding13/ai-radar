# Crea uno zip "pulito" di AI Radar da passare ad altri, sul Desktop.
# Esclude i tuoi dati (data\: contenuti, note, profilo browser), la inbox e il tuo collegamento.
# Le fonti iniziali del pacchetto sono quelle in fonti-condivise.json (modificabile).
$ErrorActionPreference = 'Stop'
$Root    = Split-Path -Parent $MyInvocation.MyCommand.Path
$Out     = Join-Path ([Environment]::GetFolderPath('Desktop')) 'AI Radar (da condividere).zip'
$Stage   = Join-Path $env:TEMP ('airadar-pkg-' + [guid]::NewGuid().ToString('N'))
$Dest    = Join-Path $Stage 'AI Radar'

New-Item -ItemType Directory -Path $Dest -Force | Out-Null
try {
    Copy-Item (Join-Path $Root 'app') $Dest -Recurse
    foreach ($f in @('server.ps1', 'crea-collegamento.ps1', 'Avvia AI Radar.cmd', 'Ricrea collegamento.cmd', 'LEGGIMI.md', 'ISTRUZIONI-AI.md')) {
        Copy-Item (Join-Path $Root $f) $Dest
    }
    $fonti = Join-Path $Root 'fonti-condivise.json'
    if (Test-Path $fonti) {
        $null = Get-Content $fonti -Raw -Encoding UTF8 | ConvertFrom-Json   # verifica che il JSON sia valido
        Copy-Item $fonti (Join-Path $Dest 'app\fonti-iniziali.json')
    }
    if (Test-Path $Out) { Remove-Item $Out -Force }
    Compress-Archive -Path $Dest -DestinationPath $Out
    $kb = [math]::Round((Get-Item $Out).Length / 1KB)
    Write-Host ""
    Write-Host "Pacchetto creato: $Out ($kb KB)" -ForegroundColor Green
    Write-Host "Chi lo riceve: estrae lo zip, apre la cartella 'AI Radar' e fa doppio clic su 'Avvia AI Radar.cmd'."
    Start-Process explorer.exe -ArgumentList "/select,`"$Out`""
} finally {
    Remove-Item $Stage -Recurse -Force -ErrorAction SilentlyContinue
}
