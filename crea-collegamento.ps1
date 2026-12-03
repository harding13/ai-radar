# Crea (o ricrea) il collegamento "AI Radar.lnk" nella cartella dell'app.
# Va rilanciato solo se sposti la cartella.
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$ps = Join-Path $env:SystemRoot 'System32\WindowsPowerShell\v1.0\powershell.exe'
$sh = New-Object -ComObject WScript.Shell
$lnk = $sh.CreateShortcut((Join-Path $Root 'AI Radar.lnk'))
$lnk.TargetPath = $ps
$lnk.Arguments = '-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + (Join-Path $Root 'server.ps1') + '"'
$lnk.WorkingDirectory = $Root
$lnk.IconLocation = (Join-Path $Root 'app\icon.ico') + ',0'
$lnk.WindowStyle = 7
$lnk.Description = 'AI Radar - il tuo giornale sull''AI'
$lnk.Save()
Write-Host "Collegamento creato: $(Join-Path $Root 'AI Radar.lnk')"
