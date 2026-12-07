[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$SiteDirectory
)

$ErrorActionPreference = "Stop"
$resolvedSite = [System.IO.Path]::GetFullPath($SiteDirectory)

if (-not (Test-Path -LiteralPath $resolvedSite -PathType Container)) {
    throw "Site directory does not exist: $resolvedSite"
}

$requiredFiles = @("index.html", "styles.css", "script.js")
$failures = New-Object System.Collections.Generic.List[string]

foreach ($file in $requiredFiles) {
    $path = Join-Path $resolvedSite $file
    if (-not (Test-Path -LiteralPath $path -PathType Leaf)) {
        $failures.Add("Missing required file: $file")
    }
}

if ($failures.Count -eq 0) {
    $indexPath = Join-Path $resolvedSite "index.html"
    $scriptPath = Join-Path $resolvedSite "script.js"
    $index = Get-Content -Raw -LiteralPath $indexPath
    $script = Get-Content -Raw -LiteralPath $scriptPath
    $combined = "$index`n$script"

    $blockedPatterns = [ordered]@{
        "noindex" = "Production indexing is still disabled."
        "fictional" = "Fictional content label remains."
        "demonstration" = "Demonstration content label remains."
        "\.example" = "Reserved example email or domain remains."
        "example\.invalid" = "Invalid placeholder email remains."
        "data-demo-form" = "The enquiry form is still in demonstration mode."
        "data-demo-whatsapp" = "The WhatsApp action is still in demonstration mode."
        "Demo complete" = "The form still uses the demonstration response."
        "A verified client review would appear here" = "The review placeholder remains."
        "No testimonial is claimed" = "The review placeholder remains."
    }

    foreach ($entry in $blockedPatterns.GetEnumerator()) {
        if ($combined -match $entry.Key) {
            $failures.Add($entry.Value)
        }
    }

    if ($index.Length -lt 5000) {
        $failures.Add("HTML is unexpectedly small; confirm that meaningful page content is present.")
    }

    if ($index -match '<div\s+id=["'']root["'']\s*>\s*</div>') {
        $failures.Add("Empty client-side rendering root detected.")
    }

    $imageMatches = [regex]::Matches($index, '<img[^>]+src=["'']([^"'']+)["'']')
    foreach ($match in $imageMatches) {
        $relativeImage = $match.Groups[1].Value
        if ($relativeImage -match '^(https?:|data:)') {
            continue
        }
        $imagePath = Join-Path $resolvedSite $relativeImage
        if (-not (Test-Path -LiteralPath $imagePath -PathType Leaf)) {
            $failures.Add("Missing image referenced by HTML: $relativeImage")
        }
    }
}

$blockerFile = Join-Path $resolvedSite "LAUNCH-BLOCKERS.md"
if (Test-Path -LiteralPath $blockerFile -PathType Leaf) {
    $failures.Add("LAUNCH-BLOCKERS.md still exists. Complete and remove it after approval.")
}

$caddyExample = Join-Path $resolvedSite "Caddyfile.example"
if (Test-Path -LiteralPath $caddyExample -PathType Leaf) {
    $failures.Add("Caddyfile.example remains. Remove it from the public site files and validate your host configuration.")
}

if ($failures.Count -gt 0) {
    Write-Output "NO-GO — $($failures.Count) launch blocker(s) found:"
    foreach ($failure in $failures) {
        Write-Output "- $failure"
    }
    exit 1
}

Write-Output "PASS — automated Starter launch blockers were not found."
Write-Output "Next: complete docs/post-reply-demo.md and obtain written approval."
