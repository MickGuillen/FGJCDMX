Get-ChildItem -Filter *.html | ForEach-Object {
  $c = Get-Content $_.FullName -Raw
  $o = $c
  # A before a dot (optional chaining corrupted): elA.addEventListener -> el?.addEventListener
  $c = [regex]::Replace($c, '(?<=[A-Za-z0-9_)])A(?=\.)', '?')
  if ($c -ne $o) {
    Set-Content -Path $_.FullName -Value $c -NoNewline -Encoding UTF8
    Write-Output ("FIXED: " + $_.Name)
  }
}
