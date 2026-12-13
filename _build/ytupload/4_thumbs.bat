@echo off
cd /d "%~dp0"
set PYTHONUTF8=1
set PYTHONIOENCODING=utf-8
chcp 65001 >nul
py yt_upload.py --thumbs || python yt_upload.py --thumbs
pause
