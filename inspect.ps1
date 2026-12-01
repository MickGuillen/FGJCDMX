$line = (Get-Content codigoinventariov2.html -Encoding UTF8)[421]
$idx = $line.IndexOf([char]0x4D + [char]0xC3)
Write-Output "idx=$idx"
if ($idx -ge 0) {
  $seg = $line.Substring($idx, 8)
  Write-Output $seg
  ($seg.ToCharArray() | ForEach-Object { '{0:X4}' -f [int]$_ }) -join ' '
}
