@echo off
echo ========================================
echo React Native Component Registration Fix
echo ========================================

echo Stopping all Node.js processes...
taskkill /F /IM node.exe >nul 2>&1

echo Cleaning Metro cache...
rmdir /S /Q node_modules\.cache 2>nul
rmdir /S /Q %TEMP%\metro-* 2>nul
rmdir /S /Q %TEMP%\react-native-* 2>nul
rmdir /S /Q %TEMP%\haste-map-* 2>nul

echo Cleaning Android build...
cd android
call gradlew.bat clean
cd ..

echo Verifying package.json and app.json match...
echo const fs = require('fs'); > temp-fix.js
echo const pkg = require('./package.json'); >> temp-fix.js
echo const app = require('./app.json'); >> temp-fix.js
echo if (pkg.name !== app.name) { >> temp-fix.js
echo   console.log('Fixing app name mismatch...'); >> temp-fix.js
echo   app.name = 'health'; >> temp-fix.js
echo   fs.writeFileSync('./app.json', JSON.stringify(app, null, 2)); >> temp-fix.js
echo } >> temp-fix.js
echo console.log('App name is: ' + app.name); >> temp-fix.js
node temp-fix.js
del temp-fix.js

echo Ensuring index.js has proper registration...
echo const fs = require('fs'); > temp-reg-fix.js
echo const content = fs.readFileSync('./index.js', 'utf8'); >> temp-reg-fix.js
echo if (!content.includes("AppRegistry.registerComponent('health'")) { >> temp-reg-fix.js
echo   console.log('Fixing AppRegistry registration...'); >> temp-reg-fix.js
echo   const newContent = content.replace(/AppRegistry\.registerComponent\([^)]+\)/, "AppRegistry.registerComponent('health', () => App)"); >> temp-reg-fix.js
echo   fs.writeFileSync('./index.js', newContent); >> temp-reg-fix.js
echo } >> temp-reg-fix.js
echo console.log('AppRegistry setup is complete.'); >> temp-reg-fix.js
node temp-reg-fix.js
del temp-reg-fix.js

echo Starting the app with clean Metro server...
start cmd /c "npx react-native start --reset-cache"

echo Waiting for Metro to initialize...
ping -n 10 127.0.0.1 > nul

echo Building and running Android app...
call npx react-native run-android

echo Fix completed! The app should now start properly. 