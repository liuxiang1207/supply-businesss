# run-all.ps1 — 初始化 DB、安装依赖并启动后端与前端（在 Windows PowerShell）
# 使用：在项目根运行 `.
un-all.ps1`

param()

function Check-Command($cmd) {
  $p = Get-Command $cmd -ErrorAction SilentlyContinue
  return $p -ne $null
}

Write-Host "Running full setup script..." -ForegroundColor Cyan

if (-not (Check-Command node)) {
  Write-Host "Node.js 未安装或不可用。请先安装 Node.js (https://nodejs.org/) 或通过 nvm 安装。" -ForegroundColor Red
  exit 1
}

if (-not (Check-Command mysql)) {
  Write-Host "MySQL 客户端未检测到。你可以跳过 SQL 客户端步骤，脚本会使用 Node 来运行 init 脚本（仍然需要数据库服务运行）。" -ForegroundColor Yellow
}

# Backend: install deps, copy .env, run init
Push-Location .\backend
if (-not (Test-Path .env)) {
  if (Test-Path .env.example) { Copy-Item .env.example .env; Write-Host "Copied .env.example -> .env" }
}
Write-Host "Installing backend dependencies..."
npm install

Write-Host "Running DB init via Node script (uses .env credentials)..."
node scripts/run-init.js

# Start backend in new window
Write-Host "Starting backend (dev)..."
Start-Process powershell -ArgumentList "-NoExit -Command cd $(Resolve-Path .).Path; npm run dev"
Pop-Location

# Frontend: install deps and start in new window
Push-Location .\fronted
Write-Host "Installing frontend dependencies..."
npm install
Write-Host "Starting frontend (dev)..."
Start-Process powershell -ArgumentList "-NoExit -Command cd $(Resolve-Path .).Path; npm run dev"
Pop-Location

Write-Host "If servers started, backend -> http://localhost:3000 , frontend -> http://localhost:5173" -ForegroundColor Green
Write-Host "If Node or MySQL are missing, follow the README instructions to install them." -ForegroundColor Yellow
