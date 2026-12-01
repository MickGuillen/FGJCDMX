$dir = "c:\Users\alan_millanp\Documents\Proyecto version 1"
Get-ChildItem $dir -Filter *.html | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  $orig = $c
  $c = [regex]::Replace($c, '\)\r?\n\s*\|\| (window\.APP_DATABASE\.\w+)\r?\n\s*:\s*\[\];', ') ? $1 : [];')
  $c = [regex]::Replace($c, '\)\s*\|\| (window\.APP_DATABASE\.\w+)\s*:\s*\[\];', ') ? $1 : [];')
  if ($c -ne $orig) {
    Set-Content -Path $_.FullName -Value $c -Encoding UTF8 -NoNewline
    Write-Output ("FIXED: " + $_.Name)
  }
}
Write-Output "ternaries2-fixed"
