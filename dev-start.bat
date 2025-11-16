@echo off
chcp 65001 >nul 2>&1
echo 🚀 Запуск режима разработки Dota 2 мода...
echo.

REM Получаем путь к текущей директории
set "PROJECT_DIR=%~dp0"
cd /d "%PROJECT_DIR%"

REM Проверяем наличие npm
where npm >nul 2>&1
if errorlevel 1 (
    echo ❌ npm не найден! Установите Node.js
    pause
    exit /b 1
)

REM Проверяем наличие node_modules
if not exist "node_modules\" (
    echo ❌ node_modules не найдены! Запустите: npm install
    pause
    exit /b 1
)

echo 📦 Запускаю Panorama UI (терминал 1)...
start "Dota 2 Mod - Panorama UI" cmd /k "cd /d "%PROJECT_DIR%" && npm run dev:solid"

timeout /t 2 /nobreak >nul

echo 📦 Запускаю VScripts (терминал 2)...
start "Dota 2 Mod - VScripts" cmd /k "cd /d "%PROJECT_DIR%" && npm run dev:vscripts"

echo.
echo ✅ Оба терминала запущены!
echo.
echo 💡 Закройте окна терминалов для остановки сборки
echo.
pause

