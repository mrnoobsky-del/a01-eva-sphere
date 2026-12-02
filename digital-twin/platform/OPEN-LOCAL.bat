@echo off
setlocal
cd /d "%~dp0..\.."
set "URL=http://localhost:8000/digital-twin/platform/"
if not exist "vendor\three\build\three.module.min.js" (
  echo ERROR: Three.js local files are missing.
  echo Download and extract the COMPLETE a01-eva-sphere repository ZIP.
  pause
  exit /b 1
)
if not exist "digital-twin\platform\scenes\campus.js" (
  echo ERROR: Retail Campus scene file is missing.
  pause
  exit /b 1
)
where py >nul 2>nul
if %errorlevel%==0 (
  start "A-01 Local Server" cmd /k "cd /d ""%CD%"" && py -m http.server 8000"
  goto :wait_server
)
where python >nul 2>nul
if %errorlevel%==0 (
  start "A-01 Local Server" cmd /k "cd /d ""%CD%"" && python -m http.server 8000"
  goto :wait_server
)
echo ERROR: Python 3 was not found. Install Python 3 and retry.
pause
exit /b 1

:wait_server
echo Starting the local A-01 server...
powershell -NoProfile -Command "$ok=$false; for($i=0;$i -lt 20;$i++){try{$r=Invoke-WebRequest -UseBasicParsing 'http://localhost:8000/digital-twin/platform/';if($r.StatusCode -eq 200){$ok=$true;break}}catch{};Start-Sleep -Milliseconds 500};if(-not $ok){exit 1}"
if errorlevel 1 (
  echo ERROR: Local server did not respond on port 8000.
  echo Check whether another app is using this port.
  pause
  exit /b 1
)
start "" "%URL%"
echo A-01 platform opened. Keep the server window open while using it.
