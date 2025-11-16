# Скрипт запуска режима разработки для Dota 2 мода
# Запускает два терминала: Panorama UI и VScripts

Write-Host "🚀 Запуск режима разработки Dota 2 мода..." -ForegroundColor Cyan
Write-Host ""

# Получаем путь к директории скрипта
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

# Проверяем наличие node_modules
if (-not (Test-Path "node_modules")) {
    Write-Host "❌ node_modules не найдены! Запустите: npm install" -ForegroundColor Red
    Read-Host "Нажмите Enter для выхода"
    exit 1
}

Write-Host "📦 Запускаю Panorama UI (терминал 1)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$scriptPath'; npm run dev:solid" -WindowStyle Normal

Start-Sleep -Seconds 2

Write-Host "📦 Запускаю VScripts (терминал 2)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$scriptPath'; npm run dev:vscripts" -WindowStyle Normal

Write-Host ""
Write-Host "✅ Оба терминала запущены!" -ForegroundColor Green
Write-Host ""
Write-Host "💡 Закройте окна терминалов для остановки сборки" -ForegroundColor Yellow
Write-Host ""
Read-Host "Нажмите Enter для выхода"

