$adb = "C:\Users\Udayan Mal\AppData\Local\Microsoft\WinGet\Packages\Google.PlatformTools_Microsoft.Winget.Source_8wekyb3d8bbwe\platform-tools\adb.exe"
$logPath = "C:\workspace\experiments\SafeZone\.runtime\logs\android-logcat.txt"
New-Item -ItemType Directory -Path "C:\workspace\experiments\SafeZone\.runtime\logs" -Force | Out-Null
& $adb start-server | Out-Null
& $adb devices
Write-Host "Writing logcat to $logPath"
& $adb logcat -c
& $adb logcat ReactNative:V ReactNativeJS:V Expo:V *:S | Tee-Object -FilePath $logPath
