$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$pidFile = Join-Path $root '.runtime/pids.json'

if (!(Test-Path $pidFile)) {
  Write-Host 'No running service metadata found. Run start:all first.'
  exit 0
}

$data = Get-Content -Path $pidFile -Raw | ConvertFrom-Json
Write-Host ("Started: {0}" -f $data.startedAt)

foreach ($svc in $data.services) {
  $proc = Get-Process -Id $svc.pid -ErrorAction SilentlyContinue
  $state = if ($proc) { 'RUNNING' } else { 'STOPPED' }
  Write-Host ("- {0}: {1} (PID {2})" -f $svc.name, $state, $svc.pid)
  Write-Host ("  out: {0}" -f $svc.outLog)
  Write-Host ("  err: {0}" -f $svc.errLog)
}
