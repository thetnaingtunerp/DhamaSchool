@echo off
set "NODE_EXE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

if not exist "%NODE_EXE%" (
  echo Bundled Node.js was not found.
  echo Install Node.js from https://nodejs.org/ and then run: npm install ^&^& npm run build ^&^& npm run start
  exit /b 1
)

if not exist ".next" (
  echo Production build was not found. Run run-dev.bat, or ask Codex to build the project.
  exit /b 1
)

"%NODE_EXE%" node_modules\next\dist\bin\next start --hostname 127.0.0.1 --port 3000
