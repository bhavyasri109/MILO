# Aura-AI Web Interface

A comprehensive web-based autism support system with real-time emotion detection, interactive dashboard, and gamified learning features.

## 🌟 Features

### 1. **Dashboard** (`http://localhost:5173/dashboard`)
- **Progress Tracking**: Visual charts showing weekly improvement in communication, social, and daily living skills
- **Achievement System**: Unlock badges and track milestones
- **Safety Tracker**: Monitor safety scores and recommendations
- **Quick Insights**: AI-powered insights about mood and performance patterns

### 2. **Communication Board with Gaming** (`http://localhost:5173/communication`)
- **AAC Board**: Augmentative and Alternative Communication board with emoji categories
- **Game Mode**: Interactive learning game where users find and select symbols
  - Score tracking with streak bonuses
  - Audio feedback for correct/incorrect answers
  - Categories: Basic Needs, Feelings, Greetings, Activities
- **Text-to-Speech**: Click any symbol to hear it spoken aloud

### 3. **Emotion Detection** (`http://localhost:5173/aura`)
- Real-time facial emotion recognition using webcam
- Detects 7 emotions: Happy, Sad, Angry, Fearful, Surprised, Disgusted, Neutral
- WebSocket-based streaming for low latency

### 4. **Social Skills Training** (`http://localhost:5173/social`)
- Practice conversations in safe environment
- Emotion recognition exercises
- Interactive chat with autism-aware responses

### 5. **Daily Living** (`http://localhost:5173/daily-living`)
- Step-by-step routine guides
- Visual schedules
- Task completion tracking

## 🚀 Quick Start

### Option 1: Automated Startup (Recommended)
```powershell
.\start-web.ps1
```

This script will:
- Check and install all dependencies automatically
- Start the backend server (port 8000)
- Start the frontend dev server (port 5173)
- Open both in separate windows

### Option 2: Manual Startup

**Terminal 1 - Backend:**
```powershell
# Install backend dependencies
pip install -r requirements-web.txt

# Start FastAPI server
python main.py
```

**Terminal 2 - Frontend:**
```powershell
# Navigate to frontend folder
cd frontend

# Install frontend dependencies (first time only)
npm install

# Start development server
npm run dev
```

### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 📋 Requirements

### Backend
- Python 3.11+
- FastAPI
- TensorFlow
- OpenCV
- See `requirements-web.txt` for full list

### Frontend
- Node.js 16+
- React 19
- Vite
- See `frontend/package.json` for full list

## 🎮 Using the Gaming Feature

### Communication Board Game Mode

1. Navigate to the **Communication** page
2. Click the **"Play Game"** button (gamepad icon)
3. The system will announce a target symbol to find
4. Click the correct symbol to earn points
5. Build up streaks for bonus points!

**Scoring:**
- Correct answer: +10 points + (streak × 2) bonus
- Wrong answer: Streak resets to 0
- Audio feedback for each action

**Game Controls:**
- 🎮 Toggle Game Mode
- 🏆 View current score
- ⭐ Track your streak
- 🔊 Replay target symbol audio

## 📁 Project Structure

```
Aura-Ai/
├── main.py                  # FastAPI backend server
├── aura-ai.py              # Original voice assistant (still works!)
├── face.py                 # Standalone emotion detection
├── requirements-web.txt    # Backend dependencies
├── start-web.ps1          # Automated startup script
├── frontend/              # React/Vite frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx      # Progress tracking page
│   │   │   ├── Communication.jsx  # AAC board with gaming
│   │   │   ├── AuraFeature.jsx   # Emotion detection
│   │   │   ├── SocialTraining.jsx # Social skills
│   │   │   └── DailyLiving.jsx   # Routines
│   │   ├── features/
│   │   │   └── communication/
│   │   │       └── AACBoard.jsx  # Gaming component
│   │   └── components/
│   ├── package.json
│   └── vite.config.js
└── emotion_fast_model.h5  # TensorFlow emotion model
```

## 🔧 Configuration

### Backend Port
Edit `main.py` line at bottom:
```python
uvicorn.run(app, host="0.0.0.0", port=8000)  # Change port here
```

### Frontend Port
Edit `frontend/vite.config.js`:
```javascript
server: {
  port: 5173  // Change port here
}
```

## 🐛 Troubleshooting

### Port Already in Use
```powershell
# Find process using port 8000
Get-Process -Id (Get-NetTCPConnection -LocalPort 8000).OwningProcess

# Kill the process
Stop-Process -Id <ProcessID>
```

### Backend Not Starting
- Ensure Python 3.11+ is installed
- Check `emotion_fast_model.h5` exists
- Install dependencies: `pip install -r requirements-web.txt`

### Frontend Not Starting
- Ensure Node.js 16+ is installed
- Clear node_modules: `rm -r frontend/node_modules`
- Reinstall: `cd frontend; npm install`

### Webcam Not Working
- Grant browser camera permissions
- Check if another app is using the camera
- Try a different browser (Chrome/Edge recommended)

## 🎯 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/api/chat` | Send message to AI assistant |
| GET | `/api/dashboard/progress` | Get progress data |
| GET | `/api/dashboard/achievements` | Get achievements |
| GET | `/api/dashboard/stats` | Get statistics |
| WS | `/ws/emotion` | Real-time emotion detection |
| GET | `/api/communication/categories` | Get AAC categories |
| GET | `/api/routines` | Get daily routines |

## 📚 Technical Stack

**Frontend:**
- React 19.2 - UI framework
- Vite 7.2 - Build tool
- TailwindCSS 4.1 - Styling
- Framer Motion 12 - Animations
- React Router 7 - Navigation
- Zustand 5 - State management
- Recharts 3 - Data visualization

**Backend:**
- FastAPI - Web framework
- TensorFlow 2.18 - Emotion detection
- OpenCV - Image processing
- WebSockets - Real-time communication
- Uvicorn - ASGI server

## 🤝 Integration with aura-ai.py

The web interface runs **alongside** the original voice assistant. You can use:
- `aura-ai.py` for voice-based autism support
- Web interface for visual dashboard and games
- Both together for comprehensive support!

## 📝 Notes

- Dashboard shows simulated data - connect to real database for production
- Emotion model requires webcam access
- Game difficulty adjusts automatically based on performance
- All text-to-speech works offline (browser-based)

## 🎉 Enjoy!

The dashboard and gaming features are now fully integrated and working! Have fun exploring all the autism support tools!
