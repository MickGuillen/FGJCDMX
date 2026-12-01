Get-ChildItem -Filter *.html | Where-Object { $_.Name -ne 'inicio-sesion.html' } | ForEach-Object {
  $c = Get-Content $_.FullName -Raw
  if ($c -notmatch 'toolbar\.js') {
    $c = $c -replace '</body>', "  <script src=`"toolbar.js`"></script>`n</body>"
    Set-Content -Path $_.FullName -Value $c -NoNewline -Encoding UTF8
    Write-Output "OK: $($_.Name)"
  }
  else {
    Write-Output "SKIP: $($_.Name)"
  }
}
