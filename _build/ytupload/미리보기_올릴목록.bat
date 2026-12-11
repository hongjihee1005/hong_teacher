@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PYTHONUTF8=1
py yt_upload.py --dry-run || python yt_upload.py --dry-run
pause
