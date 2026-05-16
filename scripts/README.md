# SafeZone Automation

Use the workspace root commands to run all services automatically.

## Start all services

```powershell
cd C:\workspace\experiments\SafeZone
npm run start:all
```

This starts:
- backend (`backend` on port 5000)
- mobile (`mobile-app` via Expo on port 19002)
- web dashboard (`web-dashboard` via Vite on port 5173)

## Check status

```powershell
cd C:\workspace\experiments\SafeZone
npm run status:all
```

## Stop all services

```powershell
cd C:\workspace\experiments\SafeZone
npm run stop:all
```

## Logs

Runtime files are saved to:
- `.runtime/pids.json`
- `.runtime/logs/*.log`

Each run uses timestamped logs.
