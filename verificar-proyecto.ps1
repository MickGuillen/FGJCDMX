[CmdletBinding()]
param(
  [string]$ProjectRoot
)

$ErrorActionPreference = 'Stop'
if ([string]::IsNullOrWhiteSpace($ProjectRoot)) {
  $ProjectRoot = $PSScriptRoot
}
$ProjectRoot = [System.IO.Path]::GetFullPath($ProjectRoot)
$errors = New-Object 'System.Collections.Generic.List[string]'
$warnings = New-Object 'System.Collections.Generic.List[string]'
$htmlFiles = @(Get-ChildItem -LiteralPath $ProjectRoot -Filter '*.html' -File)
$database = $null

if ($htmlFiles.Count -eq 0) {
  Write-Error "No se encontraron archivos HTML en $ProjectRoot"
  exit 1
}

$requiredFiles = @(
  'dashboard.html',
  'inicio-sesion.html',
  'database.js',
  'database-sources.js',
  'database-demo.js',
  'database.json'
)
foreach ($requiredFile in $requiredFiles) {
  if (-not (Test-Path -LiteralPath (Join-Path $ProjectRoot $requiredFile) -PathType Leaf)) {
    $errors.Add("Falta el archivo requerido: $requiredFile")
  }
}

$databasePath = Join-Path $ProjectRoot 'database.json'
if (Test-Path -LiteralPath $databasePath -PathType Leaf) {
  try {
    $database = Get-Content -LiteralPath $databasePath -Raw | ConvertFrom-Json
    if ($database -isnot [System.Array] -or $database.Count -eq 0) {
      $errors.Add('database.json debe contener un arreglo de inventarios con al menos un registro.')
    } else {
      $sample = $database | Where-Object { $_ -and $_.PSObject.Properties.Count -gt 0 } | Select-Object -First 1
      $normalizedKeys = @($sample.PSObject.Properties.Name | ForEach-Object {
        $_.Normalize([System.Text.NormalizationForm]::FormD) -replace '\p{Mn}', '' -replace '[^a-zA-Z0-9]', ''
      })
      if ($normalizedKeys -notcontains 'nodeinventario' -or
          $normalizedKeys -notcontains 'descripciondelbien') {
        $errors.Add('database.json no contiene los encabezados de inventario esperados.')
      }

      $inventoryIds = @($database | ForEach-Object {
        $property = $_.PSObject.Properties | Where-Object {
          ($_.Name.Normalize([System.Text.NormalizationForm]::FormD) -replace '\p{Mn}', '' -replace '[^a-zA-Z0-9]', '') -eq 'nodeinventario'
        } | Select-Object -First 1
        if ($property -and -not [string]::IsNullOrWhiteSpace([string]$property.Value)) {
          ([string]$property.Value).Trim()
        }
      })
      if ($inventoryIds.Count -eq 0) {
        $errors.Add('database.json no contiene claves de inventario utilizables.')
      }
      $duplicateGroups = @($inventoryIds | Group-Object | Where-Object { $_.Count -gt 1 })
      if ($duplicateGroups.Count -gt 0) {
        $duplicateKeys = @($duplicateGroups | Select-Object -First 5 | ForEach-Object { $_.Name })
        $duplicateList = $duplicateKeys -join ', '
        if ($duplicateGroups.Count -gt $duplicateKeys.Count) {
          $duplicateList += ', ...'
        }
        $warnings.Add("database.json contiene $($duplicateGroups.Count) clave(s) de inventario repetida(s): $duplicateList. No se borraron datos.")
      }
    }
  } catch {
    $errors.Add("database.json no se pudo leer como JSON: $($_.Exception.Message)")
  }
}

$referencePattern = '(?is)\b(?:src|href)\s*=\s*(?:"([^"]*)"|''([^'']*)'')'
$checkedReferences = 0
foreach ($htmlFile in $htmlFiles) {
  $content = Get-Content -LiteralPath $htmlFile.FullName -Raw
  $usesDatabase = $content -match '\bAPP_DATABASE(?:S)?\b'
  if ($usesDatabase -and $content -notmatch '(?i)database\.js') {
    $warnings.Add("$($htmlFile.Name) usa APP_DATABASE pero no referencia database.js.")
  }

  foreach ($match in [regex]::Matches($content, $referencePattern)) {
    $reference = if ($match.Groups[1].Success) { $match.Groups[1].Value } else { $match.Groups[2].Value }
    $reference = [System.Net.WebUtility]::HtmlDecode($reference).Trim()
    if (-not $reference -or $reference -match '^(?i)(?:[a-z][a-z0-9+.-]*:|//|#)') {
      continue
    }

    $localReference = ($reference -split '[?#]', 2)[0]
    if (-not $localReference) {
      continue
    }
    $localReference = [System.Uri]::UnescapeDataString($localReference).Replace('/', [System.IO.Path]::DirectorySeparatorChar)
    if ([System.IO.Path]::IsPathRooted($localReference)) {
      $targetPath = $localReference
    } else {
      $targetPath = Join-Path $htmlFile.DirectoryName $localReference
    }
    $checkedReferences += 1
    if (-not (Test-Path -LiteralPath $targetPath -PathType Leaf)) {
      $errors.Add("$($htmlFile.Name) referencia un archivo local inexistente: $reference")
    }
  }
}

Write-Output "HTML revisados: $($htmlFiles.Count)"
Write-Output "Referencias locales revisadas: $checkedReferences"
if ($database -is [System.Array]) {
  Write-Output "Inventarios en database.json: $($database.Count)"
}

foreach ($warning in $warnings) {
  Write-Warning $warning
}
foreach ($errorMessage in $errors) {
  Write-Output "ERROR: $errorMessage"
}

if ($errors.Count -gt 0) {
  Write-Output "Verificacion fallida: $($errors.Count) error(es), $($warnings.Count) advertencia(s)."
  exit 1
}

Write-Output "Verificacion correcta: no faltan archivos locales ni encabezados de inventario."
if ($warnings.Count -gt 0) {
  Write-Output "Advertencias: $($warnings.Count)"
}
