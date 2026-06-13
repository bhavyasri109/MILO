# 🚀 Aura-AI Web Interface - Quick Start Guide

## ✅ Setup Complete!

Your Aura-AI web interface with Dashboard and Gaming features is now fully integrated and running!

## 🌐 Access Your Application

**Frontend (Main Interface)**: http://localhost:5173
**Backend API**: http://localhost:8000
**API Documentation**: http://localhost:8000/docs

## 🎮 Available Features

### 1. **Dashboard** → http://localhost:5173/dashboard
   - 📊 Weekly progress charts (Communication, Social, Daily Living)
   - 🏆 Achievement tracking with badges
   - 📈 Performance statistics
   - 🛡️ Safety score monitoring
   - ✨ AI-powered insights

### 2. **Communication Board with Gaming** → http://localhost:5173/communication
   - 🎯 **GAME MODE**: Click the gamepad icon to activate!
   - 🎮 Find and select the target symbol
   - 🏅 Score points and build streaks
   - 🔊 Audio feedback for learning
   - 😊 Categories: Basic Needs, Feelings, Greetings, Activities

### 3. **Emotion Detection** → http://localhost:5173/aura
   - 📹 Real-time facial emotion recognition
   - 7 emotions: Happy, Sad, Angry, Fearful, Surprised, Disgusted, Neutral
   - 🎯 Live webcam feed processing

### 4. **Social Skills** → http://localhost:5173/social
   - 💬 Practice conversations safely
   - 😊 Emotion recognition exercises
   - 🤖 Chat with autism-aware AI

### 5. **Daily Living** → http://localhost:5173/daily-living
   - 📅 Visual schedules
   - ✅ Step-by-step routine guides
   - ⏱️ Task completion tracking

## 🎯 How to Use the Gaming Feature

### Playing the Communication Game:

1. **Navigate** to http://localhost:5173/communication
2. **Click** the "Play Game" button (gamepad icon 🎮)
3. **Listen** to the target symbol announcement
4. **Find** and click the correct symbol on the board
5. **Earn** points: 
   - ✅ Correct: +10 points + (streak × 2) bonus
   - ❌ Wrong: Streak resets
6. **Build streaks** for maximum points!
7. **Exit** game mode anytime by clicking the button again

**Game Elements:**
- 🏆 Score Display - Total points earned
- ⭐ Streak Counter - Consecutive correct answers
- 🔊 Audio Button - Replay target symbol
- ✅ Visual Feedback - Green checkmark for correct answers

## 🖥️ Running the Application

### Currently Running:
✅ Backend Server (Port 8000) - FastAPI/Uvicorn
✅ Frontend Server (Port 5173) - Vite/React

### To Restart:

**Option 1: Use the automated script**
```powershell
.\start-web.ps1
```

**Option 2: Manual restart**

Terminal 1 - Backend:
```powershell
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Terminal 2 - Frontend:
```powershell
cd frontend
npm run dev
```

## 📁 Project Structure

```
Aura-Ai/
├── main.py                    # ✅ FastAPI backend (NEW!)
├── aura-ai.py                # Original voice assistant
├── face.py                   # Standalone emotion detection
├── requirements-web.txt      # ✅ Backend dependencies (NEW!)
├── start-web.ps1            # ✅ Automated startup (NEW!)
├── README-WEB.md            # ✅ Full documentation (NEW!)
├── frontend/                 # ✅ React frontend (NEW!)
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx        # Progress tracking
│   │   │   ├── Communication.jsx    # AAC + Gaming
│   │   │   ├── AuraFeature.jsx     # Emotion detection
│   │   │   ├── SocialTraining.jsx  # Social skills
│   │   │   └── DailyLiving.jsx     # Routines
│   │   └── features/
│   │       └── communication/
│   │           └── AACBoard.jsx    # Gaming component!
│   ├── package.json
│   └── vite.config.js
└── emotion_fast_model.h5     # TensorFlow model
```

## 🎨 Technology Stack

**Frontend:**
- ⚛️ React 19 - Modern UI framework
- ⚡ Vite 7 - Lightning-fast build tool
- 🎨 TailwindCSS 4 - Beautiful styling
- 🎬 Framer Motion 12 - Smooth animations
- 🗺️ React Router 7 - Page navigation
- 📊 Recharts 3 - Data visualization
- 🎯 Zustand 5 - State management

**Backend:**
- 🚀 FastAPI - High-performance web framework
- 🧠 TensorFlow 2.18 - Emotion detection AI
- 📷 OpenCV - Image processing
- 🔌 WebSockets - Real-time communication
- ⚡ Uvicorn - ASGI server

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/docs` | Interactive API documentation |
| POST | `/api/chat` | Chat with AI assistant |
| GET | `/api/dashboard/progress` | Weekly progress data |
| GET | `/api/dashboard/achievements` | User achievements |
| GET | `/api/dashboard/stats` | Statistics summary |
| WS | `/ws/emotion` | Real-time emotion detection |
| GET | `/api/communication/categories` | AAC board data |
| GET | `/api/routines` | Daily routines |

## 🔧 Customization

### Change Backend Port:
Edit `main.py` bottom line:
```python
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)  # ← Change here
```

### Change Frontend Port:
Edit `frontend/vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 5173  // ← Change here
  }
})
```

## 🐛 Troubleshooting

### Port Already in Use
```powershell
# Find what's using port 8000
Get-Process -Id (Get-NetTCPConnection -LocalPort 8000).OwningProcess

# Kill it
Stop-Process -Id <ProcessID>
```

### Backend Won't Start
```powershell
# Install dependencies
pip install -r requirements-web.txt

# Verify installation
python -c "import fastapi, uvicorn; print('OK')"
```

### Frontend Won't Start
```powershell
# Reinstall dependencies
cd frontend
rm -r node_modules
npm install
```

### Webcam Issues
- Allow camera permissions in browser
- Close other apps using camera
- Try Chrome or Edge browser

## 🎉 What's New?

### Integrated from hack folder:
✅ Full React frontend with modern UI
✅ Dashboard with progress tracking
✅ **Gaming mode in Communication Board**
✅ Real-time emotion detection via WebSocket
✅ FastAPI backend integration
✅ Beautiful animations with Framer Motion
✅ Professional dark/light theme support

### Works alongside existing features:
✅ aura-ai.py voice assistant still works
✅ face.py standalone emotion detection
✅ All autism support features preserved

## 📖 Learn More

- Full documentation: [README-WEB.md](README-WEB.md)
- Original features: [QUICK_START.md](QUICK_START.md)
- Test guide: [COMPLETE_TEST_GUIDE.md](COMPLETE_TEST_GUIDE.md)
- Emotion detection: [FACIAL_EMOTION_GUIDE.md](FACIAL_EMOTION_GUIDE.md)

## 🤝 Support

The web interface enhances your Aura-AI experience with:
- Visual progress tracking
- Interactive games for learning
- Professional dashboard
- Real-time emotion monitoring
- Accessible web-based interface

Enjoy your fully integrated autism support system! 🎉
