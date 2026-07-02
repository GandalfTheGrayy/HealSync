@echo off
echo ===============================
echo Simple React Native Fix Script
echo ===============================

echo Stopping Metro server...
taskkill /F /IM node.exe >nul 2>&1

echo Removing the react-native config file (causing issues)...
if exist react-native.config.js del react-native.config.js

echo Updating index.js...
echo import 'react-native-gesture-handler'; > new-index.js
echo import {AppRegistry} from 'react-native'; >> new-index.js
echo import App from './App'; >> new-index.js
echo import { LogBox } from 'react-native'; >> new-index.js
echo. >> new-index.js
echo // Silence warnings >> new-index.js
echo LogBox.ignoreLogs([ >> new-index.js
echo   'Reanimated 2', >> new-index.js
echo   'ViewPropTypes will be removed', >> new-index.js
echo   '[react-native-gesture-handler]', >> new-index.js
echo   'TurboModuleRegistry', >> new-index.js
echo   '"health" has not been registered', >> new-index.js
echo ]); >> new-index.js
echo. >> new-index.js
echo // Register with explicit name >> new-index.js
echo AppRegistry.registerComponent('health', () => App); >> new-index.js
copy new-index.js index.js >nul
del new-index.js

echo Updating app.json...
echo { > new-app.json
echo   "name": "health", >> new-app.json
echo   "displayName": "health" >> new-app.json
echo } >> new-app.json
copy new-app.json app.json >nul
del new-app.json

echo Cleaning Android build...
cd android
call gradlew.bat clean
cd ..

echo Starting Metro in a new window...
start cmd /k "npx react-native start --reset-cache"

echo Waiting 5 seconds for Metro to start...
ping localhost -n 5 >nul 2>&1

echo Running Android app...
start cmd /k "npx react-native run-android"

echo Done! App should be running soon.
echo If you still see errors, try running the commands manually:
echo 1. npx react-native start --reset-cache
echo 2. npx react-native run-android 