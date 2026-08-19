$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
$out = Join-Path $root "artifacts"
New-Item -ItemType Directory -Force -Path $out | Out-Null

$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME

Write-Host "Windows EXE..."
dotnet publish OBD2App.csproj -f net8.0-windows10.0.19041.0 -c Release -p:WindowsPackageType=None -p:RuntimeIdentifier=win-x64 -p:SelfContained=true -p:WindowsAppSDKSelfContained=true -o "$out\OBDPulse"

Write-Host "Android APK..."
dotnet publish OBD2App.csproj -f net8.0-android -c Release -p:AndroidPackageFormat=apk -o "$out\android"

Get-ChildItem "$out\android" -Recurse -Filter *.apk | ForEach-Object {
    Copy-Item $_.FullName (Join-Path $out "OBDPulse.apk") -Force
}

Write-Host "Done. $out"
