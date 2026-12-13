@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0open-in-chrome.ps1" %*
if errorlevel 1 pause
