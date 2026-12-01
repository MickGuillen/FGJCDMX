# Fifth pass: the mojibake is M + U+00C3 + U+2030 (not 0x0178)
$e = [string][char]0xC9  # É
Get-ChildItem -Filter *.html | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  $o = $c
  $c = $c.Replace('M' + [char]0xC3 + [char]0x2030 + 'XICO', 'M' + $e + 'XICO')
  $c = $c.Replace('ANG' + [char]0xC3 + [char]0x2030 + 'LICA', 'ANG' + $e + 'LICA')
  if ($c -ne $o) {
    Set-Content -Path $_.FullName -Value $c -NoNewline -Encoding UTF8
    Write-Output "FIXED: $($_.Name)"
  }
}
