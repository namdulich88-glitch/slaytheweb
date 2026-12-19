@echo off
setlocal
cd /d "%~dp0"
if not exist node_modules (
  echo First-time setup: installing game dependencies...
  call npm install
  if errorlevel 1 pause & exit /b 1
)
if not exist dist (
  echo Building the offline game...
  call npm run build
  if errorlevel 1 pause & exit /b 1
)
echo Starting Vo Lam The Bai on this computer...
start "" http://127.0.0.1:4321
call npm run preview -- --host 127.0.0.1
pause
