# Postavlja adresu stranice na svim mjestima odjednom.
#
#   .\tools\postavi-domenu.ps1 isaiah35.hr
#
# Mijenja canonical, hreflang, og:url, JSON-LD, sitemap.xml i robots.txt.
# Pokreni iz korijena projekta. Nakon toga: git commit i push.

param(
  [Parameter(Mandatory = $true)]
  [string]$NovaDomena
)

$ErrorActionPreference = 'Stop'

# ocisti unos: makni protokol i zavrsnu kosu crtu
$host_ = $NovaDomena -replace '^https?://', '' -replace '/+$', ''
if ($host_ -notmatch '^[a-z0-9.-]+\.[a-z]{2,}$') {
  throw "Neispravna domena: $NovaDomena"
}
$novi = "https://$host_"

$datoteke = @('index.html', '404.html', 'sitemap.xml', 'robots.txt', 'README.md')

# nadi staru adresu iz canonical oznake
$idx = Get-Content -Raw -Encoding UTF8 'index.html'
if ($idx -notmatch '<link rel="canonical" href="(https://[^"/]+)') {
  throw 'Nisam nasao canonical oznaku u index.html'
}
$stari = $Matches[1]

if ($stari -eq $novi) {
  Write-Output "Adresa je vec $novi, nema promjene."
  return
}

Write-Output "$stari  ->  $novi"
foreach ($f in $datoteke) {
  if (-not (Test-Path $f)) { continue }
  $t = Get-Content -Raw -Encoding UTF8 $f
  $n = ([regex]::Matches($t, [regex]::Escape($stari))).Count
  if ($n -gt 0) {
    $t = $t.Replace($stari, $novi)
    [System.IO.File]::WriteAllText((Resolve-Path $f), $t, (New-Object System.Text.UTF8Encoding($false)))
  }
  Write-Output ("  {0,-14} {1}" -f $f, $n)
}

Write-Output ''
Write-Output 'Gotovo. Jos treba:'
Write-Output "  1. u Vercelu dodati domenu $host_ (Settings -> Domains)"
Write-Output '  2. git add -A; git commit -m "Nova domena"; git push'
