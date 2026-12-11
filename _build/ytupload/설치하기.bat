@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 필요한 프로그램을 설치합니다...
py -m pip install --upgrade -r requirements.txt || python -m pip install --upgrade -r requirements.txt
if not exist config.json copy config.example.json config.json
echo.
echo 다 됐습니다. config.json을 메모장으로 열어 폴더 주소를 고치세요.
pause
