[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$BusinessName,

    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$BusinessType,

    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$OutputDirectory
)

$ErrorActionPreference = "Stop"

$foundationDirectory = Split-Path -Parent $MyInvocation.MyCommand.Path
$seedDirectory = Join-Path $foundationDirectory "seed"
$resolvedParent = [System.IO.Path]::GetFullPath((Split-Path -Parent $OutputDirectory))
$resolvedOutput = [System.IO.Path]::GetFullPath($OutputDirectory)

if (-not (Test-Path -LiteralPath $seedDirectory -PathType Container)) {
    throw "Foundation seed is missing: $seedDirectory"
}

if ($resolvedOutput -eq $resolvedParent) {
    throw "Output directory must be a new child path, not its own parent."
}

if (Test-Path -LiteralPath $resolvedOutput) {
    throw "Output path already exists. Nothing was changed: $resolvedOutput"
}

if (-not (Test-Path -LiteralPath $resolvedParent -PathType Container)) {
    New-Item -ItemType Directory -Path $resolvedParent | Out-Null
}

New-Item -ItemType Directory -Path $resolvedOutput | Out-Null
Copy-Item -Path (Join-Path $seedDirectory "*") -Destination $resolvedOutput -Recurse

$indexPath = Join-Path $resolvedOutput "index.html"
$indexContent = Get-Content -Raw -LiteralPath $indexPath
$indexContent = $indexContent.Replace("Aangan Interior Studio", "$BusinessName — $BusinessType")
$indexContent = $indexContent.Replace("Aangan", $BusinessName)
$indexContent = $indexContent.Replace("Interior Studio · Demo", "$BusinessType · Draft")
$indexContent = $indexContent.Replace("hello@aangan.example", "EMAIL_REQUIRED@example.invalid")
Set-Content -LiteralPath $indexPath -Value $indexContent -Encoding utf8

$blockerPath = Join-Path $resolvedOutput "LAUNCH-BLOCKERS.md"
$blockers = @"
# Launch blockers — $BusinessName

This site is a private working draft. Do not publish it as a production website until every item
below is complete and the launch guard passes.

- [ ] Signed scope and first payment are stored.
- [ ] All demonstration and fictional labels are removed.
- [ ] All content is client-approved.
- [ ] Fictional images and projects are replaced with licensed client work.
- [ ] Review placeholder is replaced with an approved review or removed.
- [ ] Approved call or messaging action is connected and tested.
- [ ] Enquiry form is connected to the verified destination and tested.
- [ ] Reserved example email is removed.
- [ ] Privacy and consent wording is approved.
- [ ] Search metadata and structured data contain verified facts.
- [ ] Client-owned domain and analytics access are confirmed.
- [ ] Production host, staging hostname, backup, and rollback are confirmed.
- [ ] Production indexing is enabled only after final approval.
- [ ] Full payment has cleared.
- [ ] Full launch checklist passes.
"@
Set-Content -LiteralPath $blockerPath -Value $blockers -Encoding utf8

Write-Output "Starter project created safely."
Write-Output "Location: $resolvedOutput"
Write-Output "Status: PRIVATE DRAFT — launch blockers remain."
