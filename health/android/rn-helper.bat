@echo off
set NODE_PATH=C:\Program Files\nodejs\node.exe

if "%1"=="cli-path" (
  "%NODE_PATH%" -e "try {console.log(require('@react-native-community/cli').bin);} catch (e) {console.log(require('react-native/cli').bin);}"
  exit /b %errorlevel%
)

if "%1"=="config" (
  echo { "dependencies": {}, "project": { "android": { "packageName": "com.health" } }, "reactNativeVersion": "0.74.1" }
  exit /b 0
)

echo Invalid command
exit /b 1 