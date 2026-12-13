# Windows x64, PowerShell 5.1 or later. Everything stays under this checkout.
[CmdletBinding()]
param(
    [string]$CacheDirectory = '',
    [switch]$WithViewer,
    [switch]$ViewerOnly
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$root = Split-Path -Parent $PSScriptRoot
$version = 'blender-4.5.17-windows-x64'
$blender = Join-Path $root "tools\$version\blender.exe"
$target = Join-Path $root 'output\同济大学嘉定校区.blend'
if ($ViewerOnly -and $WithViewer) { throw 'Select either -ViewerOnly or -WithViewer.' }
if ($WithViewer -or $ViewerOnly) {
    if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) { throw 'Install Node.js with npm before rebuilding the web viewer.' }
}
if ($ViewerOnly) {
    if (-not (Test-Path -LiteralPath $target -PathType Leaf) -or -not (Test-Path -LiteralPath "$root\work\register.json" -PathType Leaf)) {
        throw 'Build the main scene and its register first. For a fresh copy, use -WithViewer.'
    }
} elseif (Test-Path -LiteralPath $target) {
    throw "A model already exists. Rebuild in a fresh checkout or back up and move it first. $target"
}
if (-not [Environment]::Is64BitOperatingSystem) { throw 'This build requires Windows x64.' }
if (-not $CacheDirectory) { $CacheDirectory = Join-Path $root 'tmp\downloads' }
$cache = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($CacheDirectory)
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Get-PinnedArchive {
    param([string]$FileName, [string]$Url, [string]$Expected)
    $file = Join-Path $cache $FileName
    if (-not (Test-Path -LiteralPath $file -PathType Leaf)) {
        Write-Host "Downloading $FileName"
        $partial = "$file.partial"
        if (Get-Command curl.exe -ErrorAction SilentlyContinue) {
            & curl.exe -fsSL --retry 3 --proto '=https' --proto-redir '=https' --output $partial $Url
            if ($LASTEXITCODE) { throw "Download failed for $Url" }
        } else {
            Invoke-WebRequest -UseBasicParsing -Uri $Url -OutFile $partial
        }
        if ((Get-FileHash -LiteralPath $partial -Algorithm SHA256).Hash -ne $Expected) {
            throw "SHA256 mismatch for $FileName"
        }
        [IO.File]::Move($partial,$file)
    } elseif ((Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $Expected) {
        throw "SHA256 mismatch in the cache for $FileName"
    }
    return $file
}

function Invoke-ModelStage {
    param([string]$Script,[string]$Model = '',[string[]]$Options = @())
    $flags = @('--background','--factory-startup')
    if ($Model) { $flags += $Model }
    $flags += @('--python-exit-code','1','--python',"source/$Script.py")
    if ($Options.Count) { $flags += '--'; $flags += $Options }
    Write-Host "Starting $Script"
    & $blender @flags
    if ($LASTEXITCODE) { throw "Blender failed at $Script ($LASTEXITCODE)" }
}

function Invoke-ViewerBuild {
    $python = Join-Path $root "tools\$version\4.5\python\bin\python.exe"
    Push-Location -LiteralPath "$root\tools\guide-dev"
    try {
        & npm.cmd ci --ignore-scripts --include=optional --prefer-offline --no-audit --no-fund --cache "$cache\npm"
        if ($LASTEXITCODE) { throw 'Unable to prepare the viewer dependencies.' }
    } finally {
        Pop-Location
    }
    Invoke-ModelStage -Script 'camera_data' -Model $target
    Invoke-ModelStage -Script 'observe_export' -Model $target
    & $python -B -s -X utf8 'source/explore/build.py' --release
    if ($LASTEXITCODE) { throw 'Failed to bundle the viewer.' }
    & $python -B -s -X utf8 'source/atlas.py'
    if ($LASTEXITCODE) { throw 'Failed to write the atlas.' }
    & "$root\source\explore\preview.ps1"
    Write-Host 'Ready: offline viewer. The gallery uses the existing still images.'
}

Push-Location -LiteralPath $root
try {
    foreach ($path in @('tmp','tools','work','output',$cache)) {
        [void][IO.Directory]::CreateDirectory($ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($path))
    }
    $dirs = @{
        TEMP='temp'; TMP='temp'; TMPDIR='temp'; CUDA_CACHE_PATH='gpu'; OPTIX_CACHE_PATH='shader'
        XDG_CACHE_HOME='cache'; BLENDER_USER_CONFIG='blender\config'; BLENDER_USER_SCRIPTS='blender\scripts'
        BLENDER_USER_DATAFILES='blender\datafiles'; BLENDER_USER_EXTENSIONS='blender\extensions'
    }
    foreach ($key in $dirs.Keys) {
        $dir = Join-Path "$root\tmp" $dirs[$key]
        [void][IO.Directory]::CreateDirectory($dir)
        Set-Item -Path "Env:$key" -Value $dir
    }
    $env:OPENBLAS_NUM_THREADS = '1'
    $env:PYTHONDONTWRITEBYTECODE = '1'
    if (-not (Test-Path -LiteralPath $blender -PathType Leaf)) {
        $archive = Get-PinnedArchive "$version.zip" "https://download.blender.org/release/Blender4.5/$version.zip" '282b9bfc14065d6341c0d70d83992f80bde09d99e0099bff260c94bbec93803d'
        [IO.Compression.ZipFile]::ExtractToDirectory($archive,"$root\tools")
    }
    if (-not (Test-Path -LiteralPath 'tools\py311\shapely\__init__.py' -PathType Leaf)) {
        $wheel = 'shapely-2.1.2-cp311-cp311-win_amd64.whl'
        $archive = Get-PinnedArchive $wheel "https://files.pythonhosted.org/packages/38/1e/3f8ea46353c2a33c1669eb7327f9665103aa3a8dfe7f2e4ef714c210b2c2/$wheel" 'c64d5c97b2f47e3cd9b712eaced3b061f2b71234b3fc263e0fcf7d889c6559dc'
        [IO.Compression.ZipFile]::ExtractToDirectory($archive,"$root\tools\py311")
    }
    if (-not $ViewerOnly) {
        Invoke-ModelStage -Script 'scene' -Options @('--static','--target','work/compiled_static.blend')
        Invoke-ModelStage -Script 'motion' -Model 'work/compiled_static.blend' -Options @('work/compiled.blend')
        Invoke-ModelStage -Script 'audit_blend' -Model 'work/compiled.blend'
        [IO.File]::Move("$root\work\compiled.blend",$target)
        Write-Host "Ready: $target"
    }
    if ($WithViewer -or $ViewerOnly) { Invoke-ViewerBuild }
} finally {
    Pop-Location
}
