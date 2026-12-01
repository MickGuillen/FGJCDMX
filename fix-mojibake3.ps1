# Third pass: pure ASCII replacements only
Get-ChildItem -Filter *.html | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  $o = $c
  $c = $c.Replace('\u00D3N', [char]0xD3 + 'N')
  $c = $c.Replace('\u00D1', [string][char]0xD1)
  $c = $c.Replace('\u00C1', [string][char]0xC1)
  $c = $c.Replace('\u00C9', [string][char]0xC9)
  $c = $c.Replace('\u2014', '-')
  if ($c -ne $o) {
    Set-Content -Path $_.FullName -Value $c -NoNewline -Encoding UTF8
    Write-Output "FIXED: $($_.Name)"
  }
}
