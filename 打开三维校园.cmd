@echo off
@chcp 65001 >nul
setlocal
pushd "%~dp0"
set "PY=%CD%\tools\blender-4.5.17-windows-x64\4.5\python\bin\python.exe"
if not exist "%PY%" goto missing
if /I "%~1"=="--check" goto check
"%PY%" -I -B -X utf8 "%CD%\source\live.py"
if errorlevel 1 goto missing
popd
exit /b 0
:check
"%PY%" -I -B -X utf8 "%CD%\source\live.py" --check
set "RET=%ERRORLEVEL%"
popd
exit /b %RET%
:missing
echo 未找到精细查看需要的文件。可以双击同目录下的 HTML 打开实时三维校园。
popd
pause
exit /b 1
