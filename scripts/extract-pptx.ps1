# Extract .pptx without Expand-Archive's ".pptx is not supported" error:
# copy to .zip first, then Expand-Archive.
# Run from repo root:  powershell -ExecutionPolicy Bypass -File scripts/extract-pptx.ps1
# Or:  .\scripts\extract-pptx.ps1 -Path "D:\project\Eduverse\EduVerse-Hackathon-Deck.pptx"

param(
    [string]$Path = "",
    [string]$OutDir = ""
)

$ErrorActionPreference = "Stop"

if (-not $Path) {
    $candidates = @(
        (Join-Path $PSScriptRoot "..\EduVerse-Hackathon-Deck.pptx"),
        (Join-Path $PSScriptRoot "..\docs\EduVerse-Hackathon-Deck.pptx"),
        "D:\project\Eduverse\EduVerse-Hackathon-Deck.pptx"
    )
    foreach ($c in $candidates) {
        $full = Resolve-Path -LiteralPath $c -ErrorAction SilentlyContinue
        if ($full) { $Path = $full.Path; break }
    }
}

if (-not $Path -or -not (Test-Path -LiteralPath $Path)) {
    Write-Error "Deck not found. Pass -Path to EduVerse-Hackathon-Deck.pptx or copy it under the repo."
}

if (-not $OutDir) {
    $OutDir = Join-Path $env:TEMP "eduverse_pptx_extract"
}

$zipCopy = Join-Path $env:TEMP "eduverse_hackathon_deck.zip"
Copy-Item -LiteralPath $Path -Destination $zipCopy -Force
if (Test-Path -LiteralPath $OutDir) {
    Remove-Item -LiteralPath $OutDir -Recurse -Force
}
New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
Expand-Archive -LiteralPath $zipCopy -DestinationPath $OutDir -Force

Write-Host "Extracted to $OutDir"
