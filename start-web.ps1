# Aura-AI Web Interface Startup Script
# Starts both backend (FastAPI) and frontend (Vite/React)

Write-Host "🚀 Starting Aura-AI Web Interface..." -ForegroundColor Cyan
Write-Host ""

# Function to check if port is in use
function Test-Port {
    param($Port)
    $connection = Test-NetConnection -ComputerName localhost -Port $Port -WarningAction SilentlyContinue
    return $connection.TcpTestSucceeded
}

# Check if ports are available
if (Test-Port 8000) {
    Write-Host "⚠️  Port 8000 is already in use. Please stop the existing process or use a different port." -ForegroundColor Yellow
    Write-Host "   You can find the process using: Get-Process -Id (Get-NetTCPConnection -LocalPort 8000).OwningProcess" -ForegroundColor Gray
}

if (Test-Port 5173) {
    Write-Host "⚠️  Port 5173 is already in use. The frontend might already be running." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📋 Installation Check..." -ForegroundColor Cyan

# Check Python dependencies
Write-Host "   Checking Python dependencies..."
$missingPython = $false
try {
    python -c "import fastapi, uvicorn, cv2, tensorflow" 2>$null
    if ($LASTEXITCODE -ne 0) {
        $missingPython = $true
    }
} catch {
    $missingPython = $true
}

if ($missingPython) {
    Write-Host "   ⚠️  Some Python packages are missing." -ForegroundColor Yellow
    Write-Host "   Installing backend dependencies..." -ForegroundColor Gray
    pip install -r requirements-web.txt
    Write-Host ""
}

Write-Host "   ✅ Python dependencies ready" -ForegroundColor Green

# Check Node dependencies
if (-not (Test-Path "frontend\node_modules")) {
    Write-Host "   ⚠️  Frontend dependencies not installed." -ForegroundColor Yellow
    Write-Host "   Installing frontend dependencies..." -ForegroundColor Gray
    cd frontend
    npm install
    cd ..
    Write-Host ""
}

Write-Host "   ✅ Frontend dependencies ready" -ForegroundColor Green
Write-Host ""

# Start backend in new window
Write-Host "🔧 Starting Backend (FastAPI)..." -ForegroundColor Cyan
Write-Host "   Backend will run on: http://localhost:8000" -ForegroundColor Gray
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; python main.py"

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start frontend in new window
Write-Host "🎨 Starting Frontend (Vite/React)..." -ForegroundColor Cyan
Write-Host "   Frontend will run on: http://localhost:5173" -ForegroundColor Gray
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; npm run dev"

Write-Host ""
Write-Host "✅ Aura-AI Web Interface is starting!" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Access the application at:" -ForegroundColor Cyan
Write-Host "   🌐 Frontend: " -NoNewline -ForegroundColor White
Write-Host "http://localhost:5173" -ForegroundColor Blue
Write-Host "   ⚙️  Backend API: " -NoNewline -ForegroundColor White
Write-Host "http://localhost:8000" -ForegroundColor Blue
Write-Host ""
Write-Host "🎮 Features Available:" -ForegroundColor Cyan
Write-Host "   • Dashboard - Track progress and achievements" -ForegroundColor White
Write-Host "   • Communication Board with Gaming Mode" -ForegroundColor White
Write-Host "   • Facial Emotion Detection" -ForegroundColor White
Write-Host "   • Social Skills Training" -ForegroundColor White
Write-Host "   • Daily Living Routines" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to close this window..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
