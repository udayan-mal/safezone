$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$runtimeDir = Join-Path $root '.runtime'
$logsDir = Join-Path $runtimeDir 'logs'
$pidFile = Join-Path $runtimeDir 'pids.json'
$runStamp = Get-Date -Format 'yyyyMMdd-HHmmss'

New-Item -ItemType Directory -Path $runtimeDir -Force | Out-Null
New-Item -ItemType Directory -Path $logsDir -Force | Out-Null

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

function Wait-ForPortFree {
  param(
    [int]$Port,
    [int]$TimeoutSeconds = 15
  )
  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
  while ((Get-Date) -lt $deadline) {
    $list = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
    if (-not $list) { return $true }
    Start-Sleep -Milliseconds 500
  }
  return $false
}

function Start-ServiceProcess {
  param(
    [string]$Name,
    [string]$WorkingDir,
    [string]$Command
  )

  $outLog = Join-Path $logsDir ("$Name-$runStamp.out.log")
  $errLog = Join-Path $logsDir ("$Name-$runStamp.err.log")

  $psCommand = "Set-Location '$WorkingDir'; $Command"
  $proc = Start-Process -FilePath 'powershell.exe' `
    -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', $psCommand) `
    -RedirectStandardOutput $outLog `
    -RedirectStandardError $errLog `
    -PassThru

  return [PSCustomObject]@{
    name = $Name
    pid = $proc.Id
    cwd = $WorkingDir
    outLog = $outLog
    errLog = $errLog
    command = $Command
  }
}

Stop-Ports -Ports @(5000, 5173, 5174, 5175, 8081, 19000, 19001, 19002)

$assetsDir = Join-Path $root 'mobile-app/assets'
if (!(Test-Path $assetsDir)) {
  New-Item -ItemType Directory -Path $assetsDir -Force | Out-Null
}

$services = @()
$portOk = Wait-ForPortFree -Port 5000 -TimeoutSeconds 10
if (-not $portOk) { Stop-Ports -Ports @(5000) }
$services += Start-ServiceProcess -Name 'backend' -WorkingDir (Join-Path $root 'backend') -Command 'npm run dev'

$portOkMobile = Wait-ForPortFree -Port 19002 -TimeoutSeconds 6
if (-not $portOkMobile) { Stop-Ports -Ports @(19002) }
$mobileCommand = '$env:CI=1; npx expo start -c --port 19002'
$services += Start-ServiceProcess -Name 'mobile' -WorkingDir (Join-Path $root 'mobile-app') -Command $mobileCommand

$portOkWeb = Wait-ForPortFree -Port 5173 -TimeoutSeconds 6
if (-not $portOkWeb) { Stop-Ports -Ports @(5173,5174,5175) }
$services += Start-ServiceProcess -Name 'web' -WorkingDir (Join-Path $root 'web-dashboard') -Command 'npm run dev -- --port 5173 --host 0.0.0.0'

$payload = [PSCustomObject]@{
  startedAt = (Get-Date).ToString('o')
  root = $root
  services = $services
}

$payload | ConvertTo-Json -Depth 6 | Set-Content -Path $pidFile -Encoding UTF8

Write-Host 'SafeZone services started.'
Write-Host "PID file: $pidFile"
foreach ($svc in $services) {
  Write-Host ("- {0} (PID {1})" -f $svc.name, $svc.pid)
  Write-Host ("  out: {0}" -f $svc.outLog)
  Write-Host ("  err: {0}" -f $svc.errLog)
}
