Set shell = CreateObject("WScript.Shell")
cmd = "cmd.exe /c cd /d ""C:\Users\roman\Downloads\b_0dV0Oa1qutW"" && node_modules\.bin\next.cmd start -H 127.0.0.1 -p 3000 > next-launch.log 2>&1"
shell.Run cmd, 0, False
