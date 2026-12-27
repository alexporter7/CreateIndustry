[CmdletBinding()]
param(
    [string]$InstanceDir = "C:\Users\Alex\AppData\Roaming\ModrinthApp\profiles\Create Industry",
    [string]$PackDir = (Join-Path $PSScriptRoot "pack"),
    [switch]$KeepPersonalClientConfigs,
    [switch]$SkipRefresh,
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path -LiteralPath $InstanceDir)) {
    throw "Instance directory not found: $InstanceDir"
}

$packToml = Join-Path $PackDir "pack.toml"
if (-not (Test-Path -LiteralPath $packToml)) {
    throw "pack.toml not found in $PackDir. Run 'packwiz init' first."
}

$packwizCmd = Get-Command packwiz -ErrorAction SilentlyContinue
if ($packwizCmd) {
    $packwizExe = $packwizCmd.Source
} else {
    $goPackwiz = Join-Path $env:USERPROFILE "go\bin\packwiz.exe"
    if (Test-Path -LiteralPath $goPackwiz) {
        $packwizExe = $goPackwiz
    } else {
        $packwizExe = $null
    }
}

if (-not $SkipRefresh -and -not $DryRun -and -not $packwizExe) {
    throw "packwiz executable not found on PATH or at $env:USERPROFILE\go\bin\packwiz.exe."
}

Write-Output "Source instance: $InstanceDir"
Write-Output "Target packwiz folder: $PackDir"

# 1. Sync kubejs/
$srcKube = Join-Path $InstanceDir "kubejs"
$dstKube = Join-Path $PackDir "kubejs"
if (Test-Path -LiteralPath $srcKube) {
    if ($DryRun) {
        Write-Output "DRY RUN: Copy $srcKube to $dstKube and remove kubejs\config\web_server.json"
    } else {
        if (Test-Path -LiteralPath $dstKube) {
            Remove-Item -LiteralPath $dstKube -Recurse -Force
        }
        Copy-Item -LiteralPath $srcKube -Destination $dstKube -Recurse -Force
        $webServerJson = Join-Path $dstKube "config\web_server.json"
        if (Test-Path -LiteralPath $webServerJson) {
            Remove-Item -LiteralPath $webServerJson -Force
        }
        $kubeCount = (Get-ChildItem -LiteralPath $dstKube -Recurse -File).Count
        Write-Output "Synced kubejs/: $kubeCount files"
    }
} else {
    Write-Output "Skipped kubejs/: source directory not found"
}

# 2. Sync config/ and strip local/backup files
$srcCfg = Join-Path $InstanceDir "config"
$dstCfg = Join-Path $PackDir "config"
if (Test-Path -LiteralPath $srcCfg) {
    if ($DryRun) {
        Write-Output "DRY RUN: Copy $srcCfg to $dstCfg and remove .bak files, jei\world, identity, and translations-cache"
        if (-not $KeepPersonalClientConfigs) {
            Write-Output "DRY RUN: Remove config\sodium-options.json and config\iris.properties"
        }
    } else {
        if (Test-Path -LiteralPath $dstCfg) {
            Remove-Item -LiteralPath $dstCfg -Recurse -Force
        }
        Copy-Item -LiteralPath $srcCfg -Destination $dstCfg -Recurse -Force

        Get-ChildItem -LiteralPath $dstCfg -Recurse -File | Where-Object {
            $_.Name -like "*.bak" -or $_.Name -like "*.bak.*"
        } | Remove-Item -Force

        $jeiWorld = Join-Path $dstCfg "jei\world"
        if (Test-Path -LiteralPath $jeiWorld) {
            Remove-Item -LiteralPath $jeiWorld -Recurse -Force
        }

        $identityFile = Join-Path $dstCfg "identity"
        if (Test-Path -LiteralPath $identityFile) {
            Remove-Item -LiteralPath $identityFile -Force
        }

        Get-ChildItem -LiteralPath $dstCfg -Recurse -Directory -Filter "translations-cache" | Remove-Item -Recurse -Force

        if (-not $KeepPersonalClientConfigs) {
            foreach ($personalFile in @("sodium-options.json", "iris.properties")) {
                $fp = Join-Path $dstCfg $personalFile
                if (Test-Path -LiteralPath $fp) {
                    Remove-Item -LiteralPath $fp -Force
                }
            }
        }

        $cfgCount = (Get-ChildItem -LiteralPath $dstCfg -Recurse -File).Count
        Write-Output "Synced config/: $cfgCount files"
    }
} else {
    Write-Output "Skipped config/: source directory not found"
}

# 3. Sync only custom .zip gun packs from tacz/
$srcTacz = Join-Path $InstanceDir "tacz"
$dstTacz = Join-Path $PackDir "tacz"
if (Test-Path -LiteralPath $srcTacz) {
    $gunZips = Get-ChildItem -LiteralPath $srcTacz -File -Filter "*.zip"
    if ($DryRun) {
        Write-Output "DRY RUN: Copy $($gunZips.Count) custom gun pack zip files to $dstTacz (skipping tacz_default_gun)"
        foreach ($z in $gunZips) {
            Write-Output "  - $($z.Name)"
        }
    } else {
        if (Test-Path -LiteralPath $dstTacz) {
            Remove-Item -LiteralPath $dstTacz -Recurse -Force
        }
        if ($gunZips.Count -gt 0) {
            New-Item -ItemType Directory -Path $dstTacz -Force | Out-Null
            foreach ($z in $gunZips) {
                Copy-Item -LiteralPath $z.FullName -Destination (Join-Path $dstTacz $z.Name) -Force
            }
        }
        Write-Output "Synced tacz/: $($gunZips.Count) custom zip gun packs"
    }
} else {
    Write-Output "Skipped tacz/: source directory not found"
}

# 4. Run packwiz refresh
if (-not $SkipRefresh) {
    if ($DryRun) {
        Write-Output "DRY RUN: Run '$packwizExe refresh' in $PackDir"
    } else {
        Write-Output "Running packwiz refresh..."
        Push-Location -LiteralPath $PackDir
        try {
            & $packwizExe refresh
            if ($LASTEXITCODE -ne 0) {
                throw "packwiz refresh failed with exit code $LASTEXITCODE"
            }
        } finally {
            Pop-Location
        }
        Write-Output "packwiz refresh completed."
    }
}

Write-Output "Done."
