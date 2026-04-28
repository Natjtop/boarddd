$ErrorActionPreference = "Stop"
Set-Location "C:\Users\roman\Downloads\b_0dV0Oa1qutW"

$logPath = "C:\Users\roman\Downloads\b_0dV0Oa1qutW\static-server.log"
"[$(Get-Date -Format o)] starting static preview" | Out-File -FilePath $logPath -Encoding utf8 -Append

& "C:\Program Files\nodejs\node.exe" "C:\Users\roman\Downloads\b_0dV0Oa1qutW\serve-local.mjs" 2>&1 | Tee-Object -FilePath $logPath -Append
