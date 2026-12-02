@echo off
setlocal
cd /d "%~dp0..\.."
if not exist "vendor\three\build\three.module.min.js" (
  echo ERROR: Three.js local files are missing.
  echo Download and extract the complete a01-eva-sphere repository ZIP first.
  pause
  exit /b 1
)
if not exist "digital-twin\platform\scenes\campus.js" (
  echo ERROR: Retail Campus scene file is missing.
  pause
  exit /b 1
)
start "" http://localhost:8000/digital-twin/platform/
where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server 8000
  goto :eof
)
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8000
  goto :eof
)
echo Python 3 was not found. Install Python 3, then run this file again.
pause
