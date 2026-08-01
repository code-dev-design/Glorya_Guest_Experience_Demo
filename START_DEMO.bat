@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  py server.py
  goto :eof
)
where python >nul 2>nul
if %errorlevel%==0 (
  python server.py
  goto :eof
)
echo Python was not found.
echo You can still open Glorya_Demo_Single_File.html directly,
echo but use the local server for the full customer + waiter experience.
pause
