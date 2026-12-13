@echo off
@chcp 65001 >nul
setlocal
pushd "%~dp0"
set "BASE=%CD%"
set "B=%BASE%\tools\blender-4.5.17-windows-x64\blender.exe"
set "CAMPUS=%BASE%\output\同济大学嘉定校区.blend"
if not exist "%B%" goto missing
if not exist "%CAMPUS%" goto missing
for %%D in (temp gpu shader cache blender\config blender\scripts blender\datafiles blender\extensions) do if not exist "tmp\%%D\" mkdir "tmp\%%D"
set "TEMP=%BASE%\tmp\temp"
set "TMP=%TEMP%"
set "TMPDIR=%TEMP%"
set "CUDA_CACHE_PATH=%BASE%\tmp\gpu"
set "OPTIX_CACHE_PATH=%BASE%\tmp\shader"
set "XDG_CACHE_HOME=%BASE%\tmp\cache"
set "BLENDER_USER_CONFIG=%BASE%\tmp\blender\config"
set "BLENDER_USER_SCRIPTS=%BASE%\tmp\blender\scripts"
set "BLENDER_USER_DATAFILES=%BASE%\tmp\blender\datafiles"
set "BLENDER_USER_EXTENSIONS=%BASE%\tmp\blender\extensions"
if /i "%~1"=="--check" goto check
start "" "%B%" --factory-startup "%CAMPUS%" --python "%BASE%\source\controls.py"
popd
exit /b 0
:check
"%B%" --background --factory-startup "%CAMPUS%" --python-exit-code 1 --python "%BASE%\source\controls.py" --python "%BASE%\source\check_controls.py"
set "RET=%ERRORLEVEL%"
popd
exit /b %RET%
:missing
echo 请保留原有目录结构，确认 tools 内的 Blender 和 output 内的模型都在。
popd
pause
exit /b 1
