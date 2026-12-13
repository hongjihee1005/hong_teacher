@echo off
cd /d "%~dp0"
echo Installing...
py -m pip install --upgrade -r requirements.txt || python -m pip install --upgrade -r requirements.txt
if not exist config.json copy config.example.json config.json
echo.
echo Done. Open config.json with Notepad and set watch_folder.
pause
