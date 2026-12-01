[CmdletBinding()]
param(
  [ValidateSet('real', 'demo')]
  [string]$Modo = 'real'
)

$ErrorActionPreference = 'Stop'
$verifier = Join-Path $PSScriptRoot 'verificar-proyecto.ps1'
if (-not (Test-Path -LiteralPath $verifier -PathType Leaf)) {
  Write-Error 'No se encuentra verificar-proyecto.ps1.'
  exit 1
}

& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $verifier -ProjectRoot $PSScriptRoot
if ($LASTEXITCODE -ne 0) {
  Write-Error 'La verificacion del proyecto fallo; no se abrira la aplicacion.'
  exit $LASTEXITCODE
}

$loginPage = Join-Path $PSScriptRoot 'inicio-sesion.html'
$url = ([System.Uri]$loginPage).AbsoluteUri + '?datos=' + $Modo
Write-Output "Abriendo el modo $Modo."
Start-Process $url
