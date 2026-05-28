@echo off
set "NODE_EXE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

if not exist "%NODE_EXE%" (
  echo Bundled Node.js was not found.
  echo Install Node.js from https://nodejs.org/ and then run: npm install ^&^& npm run dev
  exit /b 1
)

if not exist "node_modules\next\dist\bin\next" (
  echo Dependencies are missing. Please ask Codex to reinstall them, or install Node.js and run npm install.
  exit /b 1
)

"%NODE_EXE%" node_modules\next\dist\bin\next dev --hostname 127.0.0.1 --port 3000
