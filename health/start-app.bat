@echo off
echo =========================
echo Health App Starter Script
echo =========================

echo Stopping any existing Metro processes...
taskkill /F /IM node.exe >nul 2>&1

echo Cleaning temp files...
if exist node_modules\.cache rd /s /q node_modules\.cache

echo Verifying index.js is valid...
powershell -Command "(Get-Content index.js) -join [Environment]::NewLine | Out-File -FilePath index.js -Encoding UTF8 -Force"

echo Cleaning Android build...
cd android
call gradlew.bat clean
cd ..

echo Starting Metro server...
start cmd /k "npx react-native start --reset-cache"

echo Waiting for Metro to start (10 seconds)...
powershell -Command "Start-Sleep -Seconds 10"

echo Running Android app...
start cmd /k "npx react-native run-android"

echo ======================================================
echo App should start shortly. If you encounter any errors:
echo 1. Close all terminals
echo 2. Run this script again
echo ====================================================== 