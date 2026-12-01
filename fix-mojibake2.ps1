# Second pass using char codes to avoid literal encoding issues
function Rep([string]$s) {
  $s = $s.Replace([string][char]0x004D + [string][char]0x00C3 + [string][char]0x0178 + [string][char]0x0058 + [string][char]0x0049 + [string][char]0x0043 + [string][char]0x004F, 'MEXICO')
  return $s
}
# Simpler: targeted regex replacements on code points
Get-ChildItem -Filter *.html | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  $o = $c
  # M + U+00C3 + U+0178 + XICO -> MEXICO correct: MEXICO with É = MÉXICO
  $c = $c -replace 'M\u00C3\u0178XICO', 'M\u00C9XICO'
  $c = $c -replace 'ANG\u00C3\u0178LICA', 'ANG\u00C9LICA'
  $c = $c -replace 'OPCI"N', 'OPCI\u00D3N'
  $c = $c -replace '\u00E2\u20AC\u201D', '\u2014'
  $c = $c -replace 'CASTA\u00C1EDA', 'CASTA\u00D1EDA'
  $c = $c -replace 'ROLD\u00E1N', 'ROLD\u00C1N'
  if ($c -ne $o) {
    Set-Content -Path $_.FullName -Value $c -NoNewline -Encoding UTF8
    Write-Output "FIXED: $($_.Name)"
  }
}
