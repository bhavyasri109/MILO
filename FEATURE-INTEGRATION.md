# Aura-AI Web Integration - Feature Map

## ✅ Integrated Features from aura-ai.py

### 🧠 Autism Support Features (NEW!)

#### 1. **Social Practice Mode**
- **Backend**: `/api/social-practice/scenarios`
- **Frontend**: `/autism-support` page → Social Practice tab
- **Features**:
  - 9 social scenarios (greet classmate, start conversation, ask for help, etc.)
  - Step-by-step guidance with literal, clear language
  - Text-to-speech support for each step
  - Progress tracking through steps

#### 2. **Daily Routines**
- **Backend**: `/api/routines`
- **Frontend**: `/autism-support` page → Daily Routines tab
- **Features**:
  - 4 routines: Morning, Hygiene, Study, Bedtime
  - Interactive step-by-step completion
  - Visual progress indicators
  - Audio guidance for each step

#### 3. **Voice Commands Reference**
- **Backend**: `/api/voice-commands`
- **Frontend**: `/autism-support` page → Voice Commands tab
- **Features**:
  - Complete list of available voice commands
  - Categorized by: Autism Support, Information, Reminders, System
  - Instructions for voice interaction

#### 4. **Helpful Tips**
- **Frontend**: `/autism-support` page → Tips tab
- **Features**:
  - 6 supportive tips for autism users
  - Practice guidance
  - Routine importance
  - Emotion awareness explanation

### 😊 Emotion Detection

#### 1. **Facial Emotion Detection**
- **Backend**: `/ws/emotion` (WebSocket)
- **Frontend**: `/aura` page → EmotionCamera component
- **Features**:
  - Real-time webcam-based emotion detection
  - 7 emotions: Happy, Sad, Angry, Fearful, Surprised, Disgusted, Neutral
  - Bounding boxes with confidence scores
  - Emotion history tracking

#### 2. **Voice Emotion Detection**
- **Backend**: Integrated in aura-ai.py (11 audio features)
- **Frontend**: Currently voice-only (not web-integrated yet)
- **Audio Features**:
  - Pitch analysis
  - Energy detection
  - Speaking rate
  - Tempo and rhythm
  - Pause detection
  - Voice brightness/roughness
  - Tremor detection

### 💬 Communication Tools

#### 1. **AAC Board with Gaming Mode**
- **Backend**: `/api/communication/categories`
- **Frontend**: `/communication` page
- **Features**:
  - 4 categories: Basic Needs, Feelings, Greetings, Activities
  - Game mode with scoring system
  - Audio feedback (Web Speech API)
  - Visual animations

#### 2. **Chat Interface**
- **Backend**: `/api/chat`
- **Frontend**: `/aura` page → VoiceChat component
- **Features**:
  - Autism-aware responses
  - Keyword-based emotional support
  - Literal, clear language

### 📊 Dashboard & Progress

#### 1. **Progress Tracking**
- **Backend**: `/api/dashboard/progress`
- **Frontend**: `/dashboard` page
- **Features**:
  - Weekly progress charts (4 weeks)
  - 3 categories: Communication, Social, Daily Living
  - Recharts visualization

#### 2. **Achievements**
- **Backend**: `/api/dashboard/achievements`
- **Frontend**: `/dashboard` page
- **Features**:
  - Achievement badges
  - Date tracking
  - Icons and descriptions

#### 3. **Statistics**
- **Backend**: `/api/dashboard/stats`
- **Frontend**: `/dashboard` page
- **Features**:
  - Streak counter
  - Tasks completed
  - Goals achieved
  - Safety score

### 🔍 Information & Utilities

#### 1. **Wikipedia Search**
- **Backend**: `/api/wikipedia/{topic}`
- **Frontend**: Can be integrated into voice chat
- **Features**:
  - Topic search with 3-sentence summaries
  - Error handling for disambiguation

#### 2. **Time & Date**
- **Backend**: `/api/time`
- **Frontend**: Can be displayed in UI
- **Features**:
  - Current time in 12-hour format
  - Full date with day name
  - ISO timestamp

#### 3. **Jokes**
- **Backend**: `/api/joke`
- **Frontend**: Can be integrated into chat
- **Features**:
  - Random programming jokes
  - Fallback joke library

## 🎯 Navigation Structure

```
Home (/)
├── Aura AI (/aura)
│   ├── Emotion Camera (real-time facial detection)
│   ├── Voice Chat (autism-aware responses)
│   └── Emotion History
│
├── Autism Support (/autism-support) ⭐ NEW
│   ├── Social Practice (9 scenarios)
│   ├── Daily Routines (4 routines)
│   ├── Voice Commands (categorized list)
│   └── Helpful Tips (6 tips)
│
├── Communication (/communication)
│   └── AAC Board (gaming mode, 4 categories)
│
├── Social Skills (/social)
│   └── (Existing social training features)
│
├── Daily Living (/daily-living)
│   └── (Existing daily living features)
│
└── Dashboard (/dashboard)
    ├── Progress Charts
    ├── Achievements
    └── Statistics
```

## 🚀 How to Use

### Start Servers

**Backend:**
```bash
cd c:\Users\aaksh\OneDrive\Desktop\Aura-Ai
python -m uvicorn main:app --reload --port 8000
```

**Frontend:**
```bash
cd c:\Users\aaksh\OneDrive\Desktop\Aura-Ai\frontend
npm run dev
```

**Voice Assistant (optional):**
```bash
cd c:\Users\aaksh\OneDrive\Desktop\Aura-Ai
python aura-ai.py
```

### Access Features

1. **Open Browser**: http://localhost:5174
2. **Navigate to Autism Support**: Click "Autism Support" in navbar
3. **Try Social Practice**: Select a scenario and follow step-by-step
4. **Use Emotion Detection**: Go to "Aura AI" and allow camera access
5. **View Progress**: Go to "Dashboard" to see charts and achievements

## 🔄 Voice Features (aura-ai.py)

These features work via the command-line voice interface:

### Voice Commands Available:
- "Practice conversation" → Social practice mode
- "Start routine morning/hygiene/study/bedtime" → Routine guidance
- "How do I greet someone?" → Social skill question
- "Speak slower/faster" → Adjust speech rate
- "Quieter/louder" → Adjust volume
- "What time is it?" → Get current time
- "Weather in [city]" → Weather info
- "Wikipedia [topic]" → Search Wikipedia
- "Tell me a joke" → Get random joke
- "Remind me in [X] minutes to [task]" → Set reminder
- "Generate summary" → Create caregiver report

### Audio Features Analyzed:
1. Pitch (avg + variation)
2. Energy (avg + variation)
3. Speaking rate
4. Tempo
5. Pause ratio
6. Voice brightness
7. Voice roughness
8. Spectral brightness
9. Tremor detection
10. Zero-crossing rate
11. MFCC analysis

## 📝 Future Enhancements

### To Integrate from aura-ai.py:
- [ ] Voice recording and emotion analysis in web interface
- [ ] Caregiver summary generation via web UI
- [ ] Reminder system with notifications
- [ ] Wikipedia search widget
- [ ] Weather widget
- [ ] System commands (screenshot, etc.)
- [ ] Meeting mode
- [ ] Contact management

### Web-Specific Improvements:
- [ ] Voice input for social practice
- [ ] Real-time voice emotion visualization
- [ ] Interactive routine timer/alarm
- [ ] Achievement animations
- [ ] Customizable emotion sensitivity
- [ ] Export progress reports

## 🔧 API Endpoints Reference

### Emotion Detection
- `WS /ws/emotion` - Real-time facial emotion via WebSocket

### Autism Support
- `GET /api/social-practice/scenarios` - Get all social scenarios
- `GET /api/routines` - Get daily routines
- `GET /api/voice-commands` - Get available voice commands

### Information
- `GET /api/wikipedia/{topic}` - Wikipedia search
- `GET /api/joke` - Random joke
- `GET /api/time` - Current time and date

### Communication
- `GET /api/communication/categories` - AAC board categories
- `POST /api/chat` - Chat with autism-aware responses

### Dashboard
- `GET /api/dashboard/progress` - Weekly progress data
- `GET /api/dashboard/achievements` - User achievements
- `GET /api/dashboard/stats` - Statistics (streak, tasks, goals)

### System
- `GET /` - Health check

## ✨ Key Features Summary

1. ✅ **Real-time emotion detection** (facial + voice)
2. ✅ **9 social practice scenarios** with step-by-step guidance
3. ✅ **4 daily routines** (morning, hygiene, study, bedtime)
4. ✅ **AAC communication board** with gaming mode
5. ✅ **Progress tracking** with charts and achievements
6. ✅ **Autism-aware chat** with supportive responses
7. ✅ **Voice commands reference** for all features
8. ✅ **Sensory-safe design** (clear language, predictable layout)
9. ✅ **Text-to-speech** for social practice and routines
10. ✅ **Dark mode** optimized for comfort

---

**Built with**: React 19, Vite 7, FastAPI, TensorFlow, OpenCV, Librosa
**Autism Support**: Literal language, step-by-step guidance, sensory-safe design
