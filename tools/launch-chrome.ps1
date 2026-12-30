param(
    [int]$Port = 19222,
    [switch]$OpenLogins
)

$ErrorActionPreference = "Stop"

$chromeCandidates = @(
    "C:\Program Files\Google\Chrome\Application\chrome.exe",
    "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
)
$chromeExe = $chromeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chromeExe) {
    throw "Google Chrome executable not found in standard Windows locations."
}

$profileDir = Join-Path $env:LOCALAPPDATA "SarbaaChromeProfile"
if (-not (Test-Path $profileDir)) {
    New-Item -ItemType Directory -Path $profileDir -Force | Out-Null
}

$cdpUrl = "http://127.0.0.1:$Port/json/version"
$alreadyRunning = $false
try {
    $null = Invoke-RestMethod -Uri $cdpUrl -TimeoutSec 2
    $alreadyRunning = $true
} catch {
    $alreadyRunning = $false
}

$loginUrls = @(
    "https://app.apollo.io/",
    "https://www.indiamart.com/",
    "https://www.justdial.com/"
)

if (-not $alreadyRunning) {
    $args = @(
        "--remote-debugging-port=$Port",
        "--remote-allow-origins=*",
        "--user-data-dir=$profileDir",
        "--no-first-run",
        "--no-default-browser-check"
    )
    if ($OpenLogins) {
        $args += $loginUrls
    }
    Start-Process -FilePath $chromeExe -ArgumentList $args | Out-Null

    $ready = $false
    for ($i = 0; $i -lt 20; $i++) {
        Start-Sleep -Milliseconds 500
        try {
            $null = Invoke-RestMethod -Uri $cdpUrl -TimeoutSec 2
            $ready = $true
            break
        } catch {
            # Wait for Chrome CDP socket
        }
    }
    if (-not $ready) {
        throw "Chrome started, but CDP did not respond on $cdpUrl."
    }
    Write-Output "Chrome started with CDP on port $Port (profile: $profileDir)."
} else {
    Write-Output "Chrome CDP already running on port $Port."
    if ($OpenLogins) {
        foreach ($url in $loginUrls) {
            Start-Process -FilePath $chromeExe -ArgumentList @("--user-data-dir=$profileDir", $url) | Out-Null
        }
    }
}
