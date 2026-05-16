$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$runtimeDir = Join-Path $root '.runtime'
$pidFile = Join-Path $runtimeDir 'pids.json'

function Stop-Ports {
  param([int[]]$Ports)
  foreach ($port in $Ports) {
    try {
      $listeners = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
      if ($listeners) {
        $pids = $listeners | Select-Object -ExpandProperty OwningProcess -Unique
        foreach ($pid in $pids) {
          try { Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue } catch {}
        }
      }
    } catch {}
  }
}

if (Test-Path $pidFile) {
  $data = Get-Content -Path $pidFile -Raw | ConvertFrom-Json
  foreach ($svc in $data.services) {
    try {
      Stop-Process -Id $svc.pid -Force -ErrorAction SilentlyContinue
      Write-Host ("Stopped {0} (PID {1})" -f $svc.name, $svc.pid)
    } catch {
      Write-Host ("Could not stop {0} (PID {1})" -f $svc.name, $svc.pid)
    }
  }

  Remove-Item $pidFile -Force -ErrorAction SilentlyContinue
}

Stop-Ports -Ports @(5000, 5173, 5174, 5175, 8081, 19000, 19001, 19002)
Write-Host 'SafeZone services stopped.'
