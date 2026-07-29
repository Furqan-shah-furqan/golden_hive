@echo off
cd /d "%~dp0"
start "" http://127.0.0.1:5501
where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server 5501
) else (
  python -m http.server 5501
)
