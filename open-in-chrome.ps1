# Opens the "Poisk Vorov" landing page in Google Chrome.
#
# Examples:
#   powershell -ExecutionPolicy Bypass -File .\landing\open-in-chrome.ps1
#   powershell -ExecutionPolicy Bypass -File .\landing\open-in-chrome.ps1 -Page faq_panel.html
#   powershell -ExecutionPolicy Bypass -File .\landing\open-in-chrome.ps1 -Serve
param(
    [string]$Page = "index.html",
    [switch]$Serve,
    [int]$Port = 8080
)

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$target = Join-Path $root $Page
if (-not (Test-Path $target)) {
    throw "File not found: $target"
}

function Test-PortOpen {
    param([int]$PortNumber)
    $client = New-Object System.Net.Sockets.TcpClient
    try {
        $client.Connect("127.0.0.1", $PortNumber)
        $opened = $true
    } catch {
        $opened = $false
    } finally {
        $client.Dispose()
    }
    return $opened
}

$candidates = @()
if ($env:ProgramFiles) {
    $candidates += (Join-Path $env:ProgramFiles "Google\Chrome\Application\chrome.exe")
}
if (${env:ProgramFiles(x86)}) {
    $candidates += (Join-Path ${env:ProgramFiles(x86)} "Google\Chrome\Application\chrome.exe")
}
if ($env:LOCALAPPDATA) {
    $candidates += (Join-Path $env:LOCALAPPDATA "Google\Chrome\Application\chrome.exe")
}

$chrome = $null
foreach ($candidate in $candidates) {
    if (Test-Path $candidate) {
        $chrome = $candidate
        break
    }
}

$url = ([System.Uri]$target).AbsoluteUri

if ($Serve) {
    if (-not (Test-PortOpen $Port)) {
        Write-Host "Starting local server: http://127.0.0.1:$Port/"
        $serverArgs = @("-3.14", "-m", "http.server", "$Port", "--bind", "127.0.0.1")
        $server = Start-Process -FilePath "py" -ArgumentList $serverArgs -WorkingDirectory $root -WindowStyle Hidden -PassThru
        for ($i = 0; $i -lt 50; $i++) {
            Start-Sleep -Milliseconds 200
            if (Test-PortOpen $Port) { break }
        }
        Write-Host "Server PID $($server.Id). Stop with: Stop-Process -Id $($server.Id)"
    } else {
        Write-Host "Port $Port is busy - using the running server."
    }
    $url = "http://127.0.0.1:$Port/$Page"
}

if ($chrome) {
    Start-Process -FilePath $chrome -ArgumentList "--new-window", $url
} else {
    Write-Host "Chrome not found in standard paths - opening the default browser."
    Start-Process $url
}

Write-Host "Opened: $url"
