# Thumbnail cache for the original renders. No modification to the gallery.
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName PresentationCore
$root = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$gallery = Join-Path $root 'output/图集'
$out = Join-Path $root 'output/导览资源/thumb'
New-Item -ItemType Directory -Force -Path $out | Out-Null
$n=0
foreach($file in (Get-ChildItem -LiteralPath $gallery -Filter '*.jpg' -File)) {
    if ($file.Name -notmatch '^[0-9]{3,4}\.jpg$') { continue }
    $dest = Join-Path $out $file.Name
    if((Test-Path -LiteralPath $dest) -and ((Get-Item -LiteralPath $dest).LastWriteTimeUtc -ge $file.LastWriteTimeUtc)){ continue }
    $bmp = New-Object System.Windows.Media.Imaging.BitmapImage
    $bmp.BeginInit()
    $bmp.UriSource = [System.Uri]::new($file.FullName)
    $bmp.DecodePixelWidth = 440
    $bmp.CacheOption = [System.Windows.Media.Imaging.BitmapCacheOption]::OnLoad
    $bmp.EndInit()
    $enc = New-Object System.Windows.Media.Imaging.JpegBitmapEncoder
    $enc.QualityLevel = 87
    $enc.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($bmp))
    $stream = [System.IO.File]::Create($dest)
    try { $enc.Save($stream) } finally { $stream.Dispose() }
    $n++
    if (($n % 55) -eq 0) { [System.GC]::Collect() }
}
Write-Output "$n thumbnails generated."
