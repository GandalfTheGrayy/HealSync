@echo off
echo Building and running Android app...
cd android
call gradlew.bat clean
cd ..
npx react-native run-android 