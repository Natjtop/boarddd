$ErrorActionPreference = "Stop"
Set-Location "C:\Users\roman\Downloads\b_0dV0Oa1qutW"

$logPath = "C:\Users\roman\Downloads\b_0dV0Oa1qutW\start-server.log"
"[$(Get-Date -Format o)] starting npm run start" | Out-File -FilePath $logPath -Encoding utf8 -Append

& "C:\Program Files\nodejs\npm.cmd" run start 2>&1 | Tee-Object -FilePath $logPath -Append
