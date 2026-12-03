# AI Radar - server locale minimale + apertura finestra app (Edge/Chrome in modalita --app)
# Compatibile con Windows PowerShell 5.1 (nessuna dipendenza esterna).
param([int]$Port = 8765, [switch]$NoWindow)

$ErrorActionPreference = 'Stop'
$Root     = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppDir   = Join-Path $Root 'app'
$DataDir  = Join-Path $Root 'data'
$InboxDir = Join-Path $Root 'inbox'
$DoneDir  = Join-Path $InboxDir 'importati'
$DbFile   = Join-Path $DataDir 'db.json'
$LogFile  = Join-Path $DataDir 'server.log'
$BrowserProfile  = Join-Path $DataDir 'browser-profile'
$Base     = "http://localhost:$Port/"
$Utf8     = New-Object System.Text.UTF8Encoding($false)

foreach ($d in @($DataDir, $InboxDir, $DoneDir)) {
    if (-not (Test-Path $d)) { New-Item -ItemType Directory -Path $d | Out-Null }
}

function Write-Log([string]$msg) {
    try { Add-Content -Path $LogFile -Value ("{0:yyyy-MM-dd HH:mm:ss}  {1}" -f (Get-Date), $msg) -Encoding UTF8 } catch {}
}

# Collegamento "AI Radar.lnk": lo creo (o lo correggo) se manca o punta a un'altra cartella,
# cosi chi riceve l'app in uno zip deve solo fare doppio clic su "Avvia AI Radar.cmd" la prima volta.
try {
    $lnkPath = Join-Path $Root 'AI Radar.lnk'
    $needLnk = $true
    if (Test-Path $lnkPath) {
        $cur = (New-Object -ComObject WScript.Shell).CreateShortcut($lnkPath)
        if ($cur.Arguments -and $cur.Arguments.Contains((Join-Path $Root 'server.ps1'))) { $needLnk = $false }
    }
    if ($needLnk) {
        & (Join-Path $Root 'crea-collegamento.ps1') | Out-Null
        Write-Log "Collegamento creato in $Root"
    }
} catch { Write-Log "Collegamento non creato: $($_.Exception.Message)" }

try {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 -bor [Net.SecurityProtocolType]::Tls13
} catch {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
}

# --- Browser -----------------------------------------------------------------
function Find-Browser {
    $cands = @(
        "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
        "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
        "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe",
        "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
        "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
        "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
    )
    foreach ($c in $cands) { if ($c -and (Test-Path $c)) { return $c } }
    return $null
}

$Browser = Find-Browser

function Open-AppWindow {
    if ($Browser) {
        $argList = @(
            "--app=$Base",
            "--user-data-dir=`"$BrowserProfile`"",
            '--no-first-run',
            '--no-default-browser-check',
            '--window-size=1440,920'
        )
        Start-Process -FilePath $Browser -ArgumentList $argList | Out-Null
    } else {
        Start-Process $Base | Out-Null
    }
}

# Finestra dell'app ancora aperta? (cerca il processo browser con il nostro profilo)
function Test-AppWindowAlive {
    try {
        $name = [IO.Path]::GetFileName($Browser)
        $procs = Get-CimInstance Win32_Process -Filter "Name='$name'" -ErrorAction Stop
        foreach ($p in $procs) {
            if ($p.CommandLine -and $p.CommandLine.Contains($BrowserProfile)) { return $true }
        }
        return $false
    } catch { return $true }
}

# --- Gia avviato? Allora apro solo la finestra ---------------------------------
try {
    $r = Invoke-WebRequest -Uri ($Base + 'api/ping') -UseBasicParsing -TimeoutSec 2 -Headers @{ 'X-AIRadar' = '1' }
    if ($r.Content -match 'airadar') { Open-AppWindow; exit 0 }
} catch {}

# --- HTTP helpers ------------------------------------------------------------
function Send-Bytes($ctx, [int]$code, [byte[]]$bytes, [string]$type) {
    $res = $ctx.Response
    try {
        $res.StatusCode = $code
        $res.ContentType = $type
        $res.Headers['Cache-Control'] = 'no-store'
        $res.Headers['X-Content-Type-Options'] = 'nosniff'
        $res.ContentLength64 = $bytes.Length
        if ($bytes.Length -gt 0) { $res.OutputStream.Write($bytes, 0, $bytes.Length) }
    } finally {
        try { $res.OutputStream.Close() } catch {}
    }
}

function Send-Text($ctx, [int]$code, [string]$text, [string]$type = 'text/plain; charset=utf-8') {
    Send-Bytes $ctx $code ($Utf8.GetBytes($text)) $type
}

function Read-Body($req) {
    $sr = New-Object IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)
    try { return $sr.ReadToEnd() } finally { $sr.Close() }
}

$Mime = @{
    '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'
    '.css' = 'text/css; charset=utf-8'; '.json' = 'application/json; charset=utf-8'
    '.svg' = 'image/svg+xml'; '.png' = 'image/png'; '.ico' = 'image/x-icon'
    '.webmanifest' = 'application/manifest+json'
}

function Test-HttpUrl([string]$u) {
    $uri = $null
    if (-not [Uri]::TryCreate($u, [UriKind]::Absolute, [ref]$uri)) { return $false }
    return ($uri.Scheme -eq 'http' -or $uri.Scheme -eq 'https')
}

# Proxy GET: serve all'interfaccia per leggere feed RSS e pagine (niente CORS)
function Invoke-Proxy($ctx, [string]$url) {
    if (-not (Test-HttpUrl $url)) { Send-Text $ctx 400 'URL non valido'; return }
    $req = [Net.HttpWebRequest]::Create($url)
    $req.Method = 'GET'
    $req.Timeout = 15000
    $req.ReadWriteTimeout = 15000
    $req.AllowAutoRedirect = $true
    $req.MaximumAutomaticRedirections = 8
    $req.AutomaticDecompression = [Net.DecompressionMethods]::GZip -bor [Net.DecompressionMethods]::Deflate
    $req.UserAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 Edg/131.0'
    $req.Accept = 'text/html,application/xhtml+xml,application/xml;q=0.9,application/rss+xml,application/atom+xml,*/*;q=0.8'
    $req.Headers['Accept-Language'] = 'it-IT,it;q=0.9,en;q=0.8'
    if ($req.RequestUri.Host -match '(^|\.)youtube\.com$') {
        # evita la pagina di consenso cookie EU
        $req.Headers['Cookie'] = 'SOCS=CAI; CONSENT=YES+cb'
    }
    $resp = $null
    try {
        try { $resp = $req.GetResponse() }
        catch [Net.WebException] {
            if ($_.Exception.Response) {
                $code = [int]$_.Exception.Response.StatusCode
                Send-Text $ctx 502 ("Il sito ha risposto con errore HTTP $code")
            } else {
                Send-Text $ctx 502 ("Impossibile raggiungere il sito: " + $_.Exception.Message)
            }
            return
        }
        $stream = $resp.GetResponseStream()
        $ms = New-Object IO.MemoryStream
        $buf = New-Object byte[] 65536
        $max = 10MB
        while (($n = $stream.Read($buf, 0, $buf.Length)) -gt 0) {
            $ms.Write($buf, 0, $n)
            if ($ms.Length -gt $max) { break }
        }
        $stream.Close()
        $ctx.Response.Headers['X-Final-Url'] = $resp.ResponseUri.AbsoluteUri
        $ct = $resp.ContentType
        if (-not $ct) { $ct = 'application/octet-stream' }
        Send-Bytes $ctx 200 ($ms.ToArray()) $ct
    } finally {
        if ($resp) { $resp.Close() }
    }
}

# Legge i file lasciati nella cartella inbox (dall'utente o da un'AI) e li sposta in inbox\importati
function Get-Inbox($ctx) {
    $list = New-Object System.Collections.ArrayList
    $files = Get-ChildItem -Path $InboxDir -File | Where-Object { $_.Extension -in @('.json', '.txt', '.md') }
    foreach ($f in $files) {
        try {
            $text = [IO.File]::ReadAllText($f.FullName, [Text.Encoding]::UTF8)
            [void]$list.Add([pscustomobject]@{ file = $f.Name; text = $text })
            $dest = Join-Path $DoneDir ("{0:yyyyMMdd-HHmmss}_{1}" -f (Get-Date), $f.Name)
            Move-Item -LiteralPath $f.FullName -Destination $dest -Force
        } catch { Write-Log "Inbox: errore su $($f.Name): $($_.Exception.Message)" }
    }
    $json = ConvertTo-Json -InputObject @($list.ToArray()) -Depth 3 -Compress
    if (-not $json -or $json -eq 'null') { $json = '[]' }
    Send-Text $ctx 200 $json 'application/json; charset=utf-8'
}

function Save-Db([string]$body) {
    $tmp = $DbFile + '.tmp'
    [IO.File]::WriteAllText($tmp, $body, $Utf8)
    if (Test-Path $DbFile) {
        $bak = Join-Path $DataDir 'db.backup.json'
        # backup al massimo una volta ogni 10 minuti
        if (-not (Test-Path $bak) -or ((Get-Date) - (Get-Item $bak).LastWriteTime).TotalMinutes -gt 10) {
            Copy-Item $DbFile $bak -Force
        }
        Remove-Item $DbFile -Force
    }
    Move-Item $tmp $DbFile -Force
}

$script:LastPing = Get-Date
$script:Quit = $false

function Handle-Request($ctx) {
    $req = $ctx.Request
    $hostHdr = $req.Headers['Host']
    if ($hostHdr -ne "localhost:$Port" -and $hostHdr -ne "127.0.0.1:$Port") { Send-Text $ctx 403 'Host non ammesso'; return }

    $path = $req.Url.AbsolutePath
    if ($path.StartsWith('/api/')) {
        # protezione: solo la nostra pagina (header custom + stessa origine)
        $origin = $req.Headers['Origin']
        if ($req.Headers['X-AIRadar'] -ne '1') { Send-Text $ctx 403 'Vietato'; return }
        if ($origin -and $origin -ne "http://localhost:$Port" -and $origin -ne "http://127.0.0.1:$Port") { Send-Text $ctx 403 'Origine non ammessa'; return }
        $script:LastPing = Get-Date

        switch ("$($req.HttpMethod) $path") {
            'GET /api/ping' { Send-Text $ctx 200 'airadar'; return }
            'GET /api/data' {
                if (Test-Path $DbFile) { Send-Bytes $ctx 200 ([IO.File]::ReadAllBytes($DbFile)) 'application/json; charset=utf-8' }
                else { Send-Text $ctx 200 '{}' 'application/json; charset=utf-8' }
                return
            }
            'PUT /api/data' {
                $body = Read-Body $req
                if (-not $body.TrimStart().StartsWith('{')) { Send-Text $ctx 400 'JSON non valido'; return }
                Save-Db $body
                Send-Text $ctx 200 'ok'
                return
            }
            'GET /api/inbox' { Get-Inbox $ctx; return }
            'GET /api/fetch' { Invoke-Proxy $ctx $req.QueryString['url']; return }
            'POST /api/open' {
                $u = (Read-Body $req).Trim()
                if (Test-HttpUrl $u) { Start-Process $u | Out-Null; Send-Text $ctx 200 'ok' } else { Send-Text $ctx 400 'URL non valido' }
                return
            }
            'POST /api/open-folder' {
                Start-Process explorer.exe -ArgumentList "`"$InboxDir`"" | Out-Null
                Send-Text $ctx 200 'ok'
                return
            }
            'POST /api/quit' { Send-Text $ctx 200 'ok'; $script:Quit = $true; return }
            default { Send-Text $ctx 404 'Non trovato'; return }
        }
    }

    # file statici da app\
    $rel = [Uri]::UnescapeDataString($path.TrimStart('/'))
    if ($rel -eq '') { $rel = 'index.html' }
    $full = [IO.Path]::GetFullPath((Join-Path $AppDir $rel))
    if (-not $full.StartsWith($AppDir, [StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $full -PathType Leaf)) {
        Send-Text $ctx 404 'Non trovato'; return
    }
    $ext = [IO.Path]::GetExtension($full).ToLower()
    $type = $Mime[$ext]
    if (-not $type) { $type = 'application/octet-stream' }
    Send-Bytes $ctx 200 ([IO.File]::ReadAllBytes($full)) $type
}

# --- Avvio -----------------------------------------------------------------
$listener = New-Object Net.HttpListener
$listener.Prefixes.Add($Base)
try { $listener.Start() }
catch { Write-Log "Impossibile avviare il server su $Base : $($_.Exception.Message)"; throw }
Write-Log "Server avviato su $Base (browser: $Browser)"

$started = Get-Date
if (-not $NoWindow) { Open-AppWindow }

$lastCheck = Get-Date
$misses = 0
$task = $listener.GetContextAsync()
try {
    while (-not $script:Quit) {
        if ($task.Wait(500)) {
            $ctx = $task.Result
            try { Handle-Request $ctx }
            catch {
                Write-Log "Errore richiesta $($ctx.Request.Url): $($_.Exception.Message)"
                try { Send-Text $ctx 500 ('Errore interno: ' + $_.Exception.Message) } catch {}
            }
            $task = $listener.GetContextAsync()
        }
        # chiusura automatica quando si chiude la finestra
        if (((Get-Date) - $lastCheck).TotalSeconds -ge 5 -and ((Get-Date) - $started).TotalSeconds -ge 20) {
            $lastCheck = Get-Date
            if ($Browser -and -not $NoWindow) {
                if (Test-AppWindowAlive) { $misses = 0 } else { $misses++ }
                if ($misses -ge 2) { break }
            } elseif (((Get-Date) - $script:LastPing).TotalMinutes -gt 10) { break }
        }
    }
} finally {
    $listener.Stop()
    $listener.Close()
    Write-Log 'Server arrestato'
}
