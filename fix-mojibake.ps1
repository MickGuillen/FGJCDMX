# Fix mojibake using char codes (avoids literal encoding issues in the script file)
function Decode([string]$s) {
  $sb = New-Object System.Text.StringBuilder
  $i = 0
  while ($i -lt $s.Length) {
    $ch = $s[$i]
    if ($ch -eq [char]0xC3 -and ($i + 1) -lt $s.Length) {
      $n = [int][char]$s[$i+1]
      if ($n -ge 0x80 -and $n -le 0xBF) { [void]$sb.Append([char]($n + 0x40)); $i += 2; continue }
    }
    if ($ch -eq [char]0xC2 -and ($i + 1) -lt $s.Length) {
      $n = [int][char]$s[$i+1]
      if ($n -ge 0x80 -and $n -le 0xBF) { [void]$sb.Append([char]$n); $i += 2; continue }
    }
    [void]$sb.Append($ch); $i++
  }
  return $sb.ToString()
}
Get-ChildItem -Filter *.html | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  $d = Decode $c
  if ($d -ne $c) {
    Set-Content -Path $_.FullName -Value $d -NoNewline -Encoding UTF8
    Write-Output "FIXED: $($_.Name)"
  }
}
