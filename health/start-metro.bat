@echo off
echo Stopping any existing Node.js processes...
taskkill /F /IM node.exe >nul 2>&1

echo Cleaning Temporary Files...
rmdir /S /Q "%TEMP%\metro-bundler-cache-" >nul 2>&1
rmdir /S /Q "%TEMP%\react-native-" >nul 2>&1
rmdir /S /Q "%TEMP%\haste-map-" >nul 2>&1

echo Starting Metro Server...
npx react-native start --reset-cache 