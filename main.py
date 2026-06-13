"""
FastAPI Backend for Aura-AI
Integrates autism support features with web frontend
"""

from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import cv2
import numpy as np
import base64
import logging
from typing import Optional, List, Dict
from datetime import datetime, timedelta
import os
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.base import MIMEBase
from email import encoders
import tempfile

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Email Configuration
SENDER_EMAIL = "aakshayguptha@gmail.com"
SENDER_PASSWORD = "wcba yrca rswq kkzy"

app = FastAPI(title="Aura-AI Web Backend", version="1.0.0")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for emotion detection
emotion_detector = None
emotion_model = None
face_cascade = None

def load_emotion_detector():
    """Lazy load emotion detection model"""
    global emotion_detector, emotion_model, face_cascade
    if emotion_detector is None:
        try:
            from tensorflow.keras.models import load_model
            
            model_path = "emotion_fast_model.h5"
            cascade_path = "haarcascade_frontalface_default.xml"
            
            # Load emotion model
            if os.path.exists(model_path):
                try:
                    emotion_model = load_model(model_path, compile=False)
                    logger.info("✅ Emotion model loaded successfully")
                except:
                    emotion_model = load_model(model_path)
                    logger.info("✅ Emotion model loaded (with compile)")
            else:
                logger.warning(f"⚠️ Emotion model not found at {model_path}")
                emotion_detector = False
                return False
            
            # Load face cascade
            if os.path.exists(cascade_path):
                face_cascade = cv2.CascadeClassifier(cascade_path)
            else:
                face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
            
            if face_cascade.empty():
                logger.warning("⚠️ Face cascade not loaded")
                emotion_detector = False
                return False
                
            emotion_detector = True
            return True
            
        except Exception as e:
            logger.error(f"❌ Failed to load emotion model: {e}")
            emotion_detector = False
            return False
    return emotion_detector

# Pydantic Models
class ChatRequest(BaseModel):
    message: str
    context: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    emotion: Optional[str] = None
    timestamp: str

# Autism support responses
SUPPORT_RESPONSES = {
    "greeting": [
        "Hello! How are you today?",
        "Hi there! What would you like to do?",
        "Welcome! I'm here to help you."
    ],
    "help": [
        "I can help you with communication, social skills, or daily routines. What do you need?",
        "I'm here to support you. Would you like to practice conversation or learn something new?",
    ],
    "emotion_happy": "I'm glad you're feeling happy! That's wonderful! 😊",
    "emotion_sad": "I notice you might be feeling sad. Would you like to talk about it or do something calming?",
    "default": "I understand. Can you tell me more?"
}

# In-memory data store
user_data = {
    "progress": [
        {"week": "Week 1", "communication": 65, "social": 55, "daily": 70},
        {"week": "Week 2", "communication": 72, "social": 60, "daily": 75},
        {"week": "Week 3", "communication": 78, "social": 68, "daily": 80},
        {"week": "Week 4", "communication": 85, "social": 75, "daily": 85},
    ],
    "achievements": [
        {
            "icon": "🌟",
            "title": "7 Day Streak",
            "description": "Completed activities for 7 consecutive days",
            "date": datetime.now().strftime("%Y-%m-%d")
        },
        {
            "icon": "💬",
            "title": "Communication Master",
            "description": "Completed 50 communication exercises",
            "date": datetime.now().strftime("%Y-%m-%d")
        }
    ],
    "game_stats": {
        "color_sorting": [],
        "step_order": [],
        "maze": []
    }
}

logger.info("🚀 Aura-AI Backend initialized")

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "running",
        "message": "Aura-AI Backend API",
        "version": "1.0.0",
        "features": ["emotion_detection", "voice_assistant", "autism_support"]
    }

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Chat endpoint with autism-aware responses"""
    try:
        message = request.message.lower()
        
        # Simple keyword-based responses
        if any(word in message for word in ["hello", "hi", "hey"]):
            response = SUPPORT_RESPONSES["greeting"][0]
        elif any(word in message for word in ["help", "assist"]):
            response = SUPPORT_RESPONSES["help"][0]
        elif "happy" in message:
            response = SUPPORT_RESPONSES["emotion_happy"]
        elif any(word in message for word in ["sad", "down", "upset"]):
            response = SUPPORT_RESPONSES["emotion_sad"]
        else:
            response = SUPPORT_RESPONSES["default"]
        
        return ChatResponse(
            response=response,
            emotion="neutral",
            timestamp=datetime.now().isoformat()
        )
    except Exception as e:
        logger.error(f"Chat error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/dashboard/progress")
async def get_progress():
    """Get user progress data"""
    return {"data": user_data["progress"]}

@app.get("/api/dashboard/achievements")
async def get_achievements():
    """Get user achievements"""
    return {"data": user_data["achievements"]}

@app.get("/api/dashboard/stats")
async def get_stats():
    """Get dashboard statistics"""
    # Calculate game stats from stored data
    total_games = sum(len(user_data["game_stats"].get(game, [])) for game in user_data["game_stats"])
    
    return {
        "streak": 7,
        "tasksCompleted": 42,
        "goalsAchieved": 8,
        "safetyScore": 95,
        "gamesPlayed": total_games
    }

# Game statistics endpoints
@app.post("/api/games/color-sorting/save")
async def save_color_sorting_score(data: dict):
    """Save color sorting game score"""
    game_record = {
        "difficulty": data.get("difficulty", "easy"),
        "items_sorted": data.get("items_sorted", 0),
        "total_items": data.get("total_items", 0),
        "accuracy": data.get("accuracy", 0),
        "timestamp": datetime.now().isoformat(),
        "date": datetime.now().strftime("%Y-%m-%d")
    }
    
    if "color_sorting" not in user_data["game_stats"]:
        user_data["game_stats"]["color_sorting"] = []
    
    user_data["game_stats"]["color_sorting"].append(game_record)
    
    # Keep only last 30 days
    user_data["game_stats"]["color_sorting"] = user_data["game_stats"]["color_sorting"][-30:]
    
    return {"success": True, "record": game_record}

@app.post("/api/games/step-order/save")
async def save_step_order_score(data: dict):
    """Save step order game score"""
    game_record = {
        "routine": data.get("routine", "washHands"),
        "correct": data.get("correct", False),
        "attempts": data.get("attempts", 1),
        "timestamp": datetime.now().isoformat(),
        "date": datetime.now().strftime("%Y-%m-%d")
    }
    
    if "step_order" not in user_data["game_stats"]:
        user_data["game_stats"]["step_order"] = []
    
    user_data["game_stats"]["step_order"].append(game_record)
    user_data["game_stats"]["step_order"] = user_data["game_stats"]["step_order"][-30:]
    
    return {"success": True, "record": game_record}

@app.post("/api/games/maze/save")
async def save_maze_score(data: dict):
    """Save maze game score"""
    game_record = {
        "difficulty": data.get("difficulty", "easy"),
        "moves": data.get("moves", 0),
        "completed": data.get("completed", False),
        "timestamp": datetime.now().isoformat(),
        "date": datetime.now().strftime("%Y-%m-%d")
    }
    
    if "maze" not in user_data["game_stats"]:
        user_data["game_stats"]["maze"] = []
    
    user_data["game_stats"]["maze"].append(game_record)
    user_data["game_stats"]["maze"] = user_data["game_stats"]["maze"][-30:]
    
    return {"success": True, "record": game_record}

@app.get("/api/games/stats")
async def get_game_stats():
    """Get all game statistics for dashboard"""
    stats = user_data.get("game_stats", {})
    
    # Calculate summary statistics
    summary = {
        "color_sorting": {
            "total_games": len(stats.get("color_sorting", [])),
            "recent": stats.get("color_sorting", [])[-7:],  # Last 7 games
            "average_accuracy": 0
        },
        "step_order": {
            "total_games": len(stats.get("step_order", [])),
            "recent": stats.get("step_order", [])[-7:],
            "success_rate": 0
        },
        "maze": {
            "total_games": len(stats.get("maze", [])),
            "recent": stats.get("maze", [])[-7:],
            "average_moves": 0
        }
    }
    
    # Calculate averages
    if stats.get("color_sorting"):
        accuracies = [g.get("accuracy", 0) for g in stats["color_sorting"]]
        summary["color_sorting"]["average_accuracy"] = sum(accuracies) / len(accuracies) if accuracies else 0
    
    if stats.get("step_order"):
        successes = [1 for g in stats["step_order"] if g.get("correct")]
        summary["step_order"]["success_rate"] = (len(successes) / len(stats["step_order"]) * 100) if stats["step_order"] else 0
    
    if stats.get("maze"):
        moves = [g.get("moves", 0) for g in stats["maze"] if g.get("completed")]
        summary["maze"]["average_moves"] = sum(moves) / len(moves) if moves else 0
    
    return summary

@app.get("/api/games/progress")
async def get_game_progress():
    """Get game progress over time for charts"""
    stats = user_data.get("game_stats", {})
    
    # Group by date for trend analysis
    progress = {
        "dates": [],
        "color_sorting_scores": [],
        "step_order_scores": [],
        "maze_scores": []
    }
    
    # Get last 7 days
    from datetime import timedelta
    today = datetime.now()
    
    for i in range(6, -1, -1):
        date = (today - timedelta(days=i)).strftime("%Y-%m-%d")
        progress["dates"].append(date)
        
        # Color sorting accuracy for this date
        color_games = [g for g in stats.get("color_sorting", []) if g.get("date") == date]
        if color_games:
            avg_accuracy = sum(g.get("accuracy", 0) for g in color_games) / len(color_games)
            progress["color_sorting_scores"].append(round(avg_accuracy, 1))
        else:
            progress["color_sorting_scores"].append(0)
        
        # Step order success rate for this date
        step_games = [g for g in stats.get("step_order", []) if g.get("date") == date]
        if step_games:
            success_rate = sum(1 for g in step_games if g.get("correct")) / len(step_games) * 100
            progress["step_order_scores"].append(round(success_rate, 1))
        else:
            progress["step_order_scores"].append(0)
        
        # Maze efficiency (inverse of moves) for this date
        maze_games = [g for g in stats.get("maze", []) if g.get("date") == date and g.get("completed")]
        if maze_games:
            avg_moves = sum(g.get("moves", 0) for g in maze_games) / len(maze_games)
            # Convert to score (less moves = better score)
            score = max(0, 100 - avg_moves * 2)
            progress["maze_scores"].append(round(score, 1))
        else:
            progress["maze_scores"].append(0)
    
    return progress

# Routine completion tracking endpoints
@app.post("/api/routines/complete")
async def complete_routine(data: dict):
    """Track routine completion"""
    routine_record = {
        "routine_id": data.get("routine_id"),
        "routine_name": data.get("routine_name"),
        "steps_completed": data.get("steps_completed", 0),
        "total_steps": data.get("total_steps", 0),
        "completed": data.get("completed", False),
        "time_taken": data.get("time_taken", 0),  # in seconds
        "timestamp": datetime.now().isoformat(),
        "date": datetime.now().strftime("%Y-%m-%d")
    }
    
    if "routine_completions" not in user_data:
        user_data["routine_completions"] = []
    
    user_data["routine_completions"].append(routine_record)
    
    # Keep only last 90 days
    user_data["routine_completions"] = user_data["routine_completions"][-90:]
    
    return {"success": True, "record": routine_record}

@app.get("/api/routines/stats")
async def get_routine_stats():
    """Get routine completion statistics"""
    completions = user_data.get("routine_completions", [])
    
    # Calculate stats per routine
    routine_stats = {}
    for record in completions:
        routine_name = record.get("routine_name", "Unknown")
        if routine_name not in routine_stats:
            routine_stats[routine_name] = {
                "total_completions": 0,
                "total_attempts": 0,
                "completion_rate": 0,
                "average_time": 0,
                "recent": []
            }
        
        routine_stats[routine_name]["total_attempts"] += 1
        if record.get("completed"):
            routine_stats[routine_name]["total_completions"] += 1
        
        routine_stats[routine_name]["recent"].append(record)
    
    # Calculate rates and averages
    for routine_name in routine_stats:
        stats = routine_stats[routine_name]
        total = stats["total_attempts"]
        completed = stats["total_completions"]
        
        stats["completion_rate"] = (completed / total * 100) if total > 0 else 0
        stats["recent"] = stats["recent"][-7:]  # Last 7 attempts
        
        # Calculate average time for completed routines
        completed_times = [r.get("time_taken", 0) for r in stats["recent"] if r.get("completed")]
        stats["average_time"] = sum(completed_times) / len(completed_times) if completed_times else 0
    
    return routine_stats

@app.get("/api/routines/progress")
async def get_routine_progress():
    """Get routine completion progress over time"""
    completions = user_data.get("routine_completions", [])
    
    # Group by date for trend analysis
    progress = {
        "dates": [],
        "completions_per_day": [],
        "completion_rate": []
    }
    
    # Get last 7 days
    from datetime import timedelta
    today = datetime.now()
    
    for i in range(6, -1, -1):
        date = (today - timedelta(days=i)).strftime("%Y-%m-%d")
        progress["dates"].append(date)
        
        # Get routines for this date
        day_records = [r for r in completions if r.get("date") == date]
        
        # Count completions
        completed_count = sum(1 for r in day_records if r.get("completed"))
        progress["completions_per_day"].append(completed_count)
        
        # Calculate completion rate
        if day_records:
            rate = completed_count / len(day_records) * 100
            progress["completion_rate"].append(round(rate, 1))
        else:
            progress["completion_rate"].append(0)
    
    return progress

@app.websocket("/ws/emotion")
async def emotion_websocket(websocket: WebSocket):
    """WebSocket for real-time facial emotion detection"""
    await websocket.accept()
    frame_count = 0
    
    try:
        # Load emotion detector
        if not load_emotion_detector():
            await websocket.send_json({
                "error": "Emotion detection model not available",
                "faces_detected": 0,
                "emotions": []
            })
            await websocket.close()
            return
        
        logger.info("Client connected to emotion detection WebSocket")
        
        # Emotion labels matching aura-ai.py
        emotions = ["Angry", "Disgusted", "Fearful", "Happy", "Neutral", "Sad", "Surprised"]
        
        while True:
            # Receive frame data
            data = await websocket.receive_text()
            
            # Process every 3rd frame for performance
            frame_count += 1
            if frame_count % 3 != 0:
                continue
            
            try:
                # Decode base64 image
                if "," in data:
                    header, encoded = data.split(",", 1)
                else:
                    encoded = data
                
                image_data = base64.b64decode(encoded)
                nparr = np.frombuffer(image_data, np.uint8)
                frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
                
                if frame is None:
                    continue
                
                # Convert to grayscale for face detection
                gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
                faces = face_cascade.detectMultiScale(gray, 1.3, 5)
                
                detected_emotions = []
                
                for (x, y, w, h) in faces:
                    # Extract face ROI
                    face_roi = gray[y:y+h, x:x+w]
                    face_roi = cv2.resize(face_roi, (48, 48))
                    face_roi = face_roi.astype("float32") / 255.0
                    face_roi = np.expand_dims(face_roi, axis=0)
                    face_roi = np.expand_dims(face_roi, axis=-1)
                    
                    # Predict emotion
                    predictions = emotion_model.predict(face_roi, verbose=0)
                    emotion_idx = np.argmax(predictions[0])
                    emotion = emotions[emotion_idx]
                    confidence = float(predictions[0][emotion_idx])
                    
                    detected_emotions.append({
                        "emotion": emotion,
                        "confidence": round(confidence * 100, 2),
                        "position": {"x": int(x), "y": int(y), "width": int(w), "height": int(h)}
                    })
                
                # Send results
                await websocket.send_json({
                    "faces_detected": len(faces),
                    "emotions": detected_emotions,
                    "timestamp": datetime.now().isoformat()
                })
                
            except Exception as e:
                logger.error(f"Frame processing error: {e}")
                await websocket.send_json({
                    "error": str(e),
                    "faces_detected": 0,
                    "emotions": []
                })
                continue
    
    except WebSocketDisconnect:
        logger.info("Client disconnected from emotion detection")
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
        try:
            await websocket.close()
        except:
            pass

@app.get("/api/communication/categories")
async def get_communication_categories():
    """Get AAC board categories for gaming feature"""
    return {
        "categories": [
            {
                "name": "Basic Needs",
                "items": [
                    {"label": "Yes", "icon": "👍", "text": "Yes"},
                    {"label": "No", "icon": "👎", "text": "No"},
                    {"label": "Restroom", "icon": "🚽", "text": "I need to use the restroom"},
                    {"label": "Hungry", "icon": "🍔", "text": "I am hungry"},
                    {"label": "Thirsty", "icon": "💧", "text": "I am thirsty"},
                    {"label": "Help", "icon": "🆘", "text": "I need help"},
                ]
            },
            {
                "name": "Feelings",
                "items": [
                    {"label": "Happy", "icon": "😊", "text": "I feel happy"},
                    {"label": "Sad", "icon": "😢", "text": "I feel sad"},
                    {"label": "Tired", "icon": "😴", "text": "I am tired"},
                    {"label": "Angry", "icon": "😠", "text": "I feel angry"},
                ]
            },
            {
                "name": "Greetings",
                "items": [
                    {"label": "Hello", "icon": "👋", "text": "Hello"},
                    {"label": "Goodbye", "icon": "👋", "text": "Goodbye"},
                    {"label": "Please", "icon": "🙏", "text": "Please"},
                    {"label": "Thank you", "icon": "💝", "text": "Thank you"},
                ]
            },
            {
                "name": "Activities",
                "items": [
                    {"label": "Play", "icon": "🎮", "text": "I want to play"},
                    {"label": "Read", "icon": "📚", "text": "I want to read"},
                    {"label": "Music", "icon": "🎵", "text": "I want to listen to music"},
                    {"label": "Break", "icon": "⏸️", "text": "I need a break"},
                ]
            }
        ]
    }

@app.get("/api/routines")
async def get_routines():
    """Get daily routines matching aura-ai.py with expanded life skills"""
    return {
        "routines": [
            {
                "id": 1,
                "name": "Morning Routine",
                "category": "Daily Living",
                "steps": ["Wake up", "Brush teeth", "Get dressed", "Eat breakfast"],
                "completed": False,
                "difficulty": "beginner"
            },
            {
                "id": 2,
                "name": "Hygiene Routine",
                "category": "Daily Living",
                "steps": ["Wash hands", "Brush teeth", "Take shower", "Change clothes"],
                "completed": False,
                "difficulty": "beginner"
            },
            {
                "id": 3,
                "name": "Study Routine",
                "category": "Daily Living",
                "steps": ["Gather materials", "Review schedule", "Start first task", "Take break every 25 minutes"],
                "completed": False,
                "difficulty": "beginner"
            },
            {
                "id": 4,
                "name": "Bedtime Routine",
                "category": "Daily Living",
                "steps": ["Put away items", "Brush teeth", "Change into pajamas", "Set alarm"],
                "completed": False,
                "difficulty": "beginner"
            },
            {
                "id": 5,
                "name": "Laundry Routine",
                "category": "Life Skills",
                "steps": [
                    "Collect dirty clothes from hamper",
                    "Sort clothes by color (whites, darks, colors)",
                    "Load washer with one pile",
                    "Add detergent (measure correct amount)",
                    "Select wash cycle and start",
                    "Set timer for when wash is done",
                    "Transfer clothes to dryer",
                    "Select dryer cycle and start",
                    "Set timer for when drying is done",
                    "Remove clothes and fold",
                    "Put clothes away"
                ],
                "completed": False,
                "difficulty": "intermediate"
            },
            {
                "id": 6,
                "name": "Simple Cooking - Making a Sandwich",
                "category": "Life Skills",
                "steps": [
                    "Gather ingredients: bread, filling, spreads",
                    "Wash hands",
                    "Get plate and knife",
                    "Lay out 2 slices of bread",
                    "Spread condiments on bread",
                    "Add filling (cheese, meat, vegetables)",
                    "Put bread slices together",
                    "Cut sandwich in half (optional)",
                    "Put away ingredients",
                    "Clean up workspace"
                ],
                "completed": False,
                "difficulty": "beginner"
            },
            {
                "id": 7,
                "name": "Money Management - Making a Purchase",
                "category": "Life Skills",
                "steps": [
                    "Choose item to buy",
                    "Check price tag",
                    "Count your money",
                    "Make sure you have enough",
                    "Go to checkout counter",
                    "Place item on counter",
                    "Give money to cashier",
                    "Wait for change (if any)",
                    "Take receipt",
                    "Put item in bag"
                ],
                "completed": False,
                "difficulty": "intermediate"
            },
            {
                "id": 8,
                "name": "Using Public Transportation - Taking the Bus",
                "category": "Life Skills",
                "steps": [
                    "Check bus schedule and route",
                    "Prepare exact fare or bus pass",
                    "Arrive at bus stop 5 minutes early",
                    "Look for correct bus number",
                    "Wait for bus to stop completely",
                    "Enter through front door",
                    "Pay fare or show pass",
                    "Find a seat or hold handrail",
                    "Watch for your stop",
                    "Press stop button one stop before yours",
                    "Exit through back or front door",
                    "Look both ways before crossing street"
                ],
                "completed": False,
                "difficulty": "advanced"
            }
        ]
    }

@app.get("/api/life-skills/teaching-tips")
async def get_teaching_tips():
    """Get evidence-based teaching tips for life skills"""
    return {
        "tips": [
            {
                "title": "Use the 'I Do, We Do, You Do' Method",
                "description": "Demonstrate the task first (I Do), then complete it together (We Do), finally let them do it independently (You Do). This gradual release builds confidence.",
                "icon": "👨‍🏫",
                "category": "Teaching Method"
            },
            {
                "title": "Break Tasks into Small Steps",
                "description": "Use task analysis to break complex activities into manageable steps. Each step should be simple and achievable.",
                "icon": "📋",
                "category": "Task Analysis"
            },
            {
                "title": "Create Visual Supports",
                "description": "Many autistic individuals are visual learners. Use checklists, picture schedules, and step-by-step diagrams.",
                "icon": "🖼️",
                "category": "Visual Supports"
            },
            {
                "title": "Practice in Real-World Settings",
                "description": "Skills learned at home must be practiced in real environments. This builds generalization and adaptability.",
                "icon": "🌍",
                "category": "Real-World Practice"
            },
            {
                "title": "Use Positive Reinforcement",
                "description": "Celebrate progress and effort, not just outcomes. Acknowledgment builds motivation and confidence.",
                "icon": "🎉",
                "category": "Motivation"
            },
            {
                "title": "Establish Predictable Routines",
                "description": "Structure and predictability reduce anxiety and allow focus on learning. Keep consistent times and sequences.",
                "icon": "⏰",
                "category": "Structure"
            },
            {
                "title": "Connect to Special Interests",
                "description": "Leverage intense interests as learning tools. If they love trains, use train schedules to teach time management.",
                "icon": "⭐",
                "category": "Motivation"
            },
            {
                "title": "Provide Sensory Accommodations",
                "description": "Create a calm, low-stress environment. Reduce distractions and provide sensory tools like noise-canceling headphones.",
                "icon": "🎧",
                "category": "Environment"
            },
            {
                "title": "Normalize Mistakes",
                "description": "Model making mistakes yourself. Create a safe space where it's okay to try and fail. Learning happens through errors.",
                "icon": "💪",
                "category": "Growth Mindset"
            },
            {
                "title": "Use Timers and Reminders",
                "description": "External supports like phone alarms and visual timers help with executive function challenges and task completion.",
                "icon": "⏲️",
                "category": "Executive Function"
            }
        ]
    }

@app.get("/api/social-practice/scenarios")
async def get_social_scenarios():
    """Get social practice scenarios from aura-ai.py"""
    return {
        "scenarios": [
            {
                "id": "greet_classmate",
                "title": "Greet a Classmate",
                "question": "How do I greet my classmate?",
                "steps": [
                    "Step 1: Look at the person.",
                    "Step 2: Smile a little. This is optional.",
                    "Step 3: Say hi or hello.",
                    "Step 4: Wait for their reply."
                ]
            },
            {
                "id": "start_conversation",
                "title": "Start a Conversation",
                "question": "How do I start talking to someone?",
                "steps": [
                    "Step 1: Stand near the person.",
                    "Step 2: Say hi.",
                    "Step 3: Ask a simple question.",
                    "For example: How are you? Or: What class is this?",
                    "Step 4: Listen to their answer."
                ]
            },
            {
                "id": "ask_for_help",
                "title": "Ask for Help",
                "question": "How do I ask my teacher for help?",
                "steps": [
                    "Step 1: Raise your hand or go near the teacher.",
                    "Step 2: Say excuse me.",
                    "Step 3: Say what you need help with.",
                    "Step 4: Say thank you after they help."
                ]
            },
            {
                "id": "respond_to_someone",
                "title": "Respond to Someone",
                "question": "What should I say when someone talks to me?",
                "steps": [
                    "Step 1: Look at the person.",
                    "Step 2: Listen to what they say.",
                    "Step 3: Answer with short words if needed.",
                    "You can say: Yes. No. Okay.",
                    "It is okay to pause before answering."
                ]
            },
            {
                "id": "say_your_name",
                "title": "Introduce Yourself",
                "question": "How do I tell my name?",
                "steps": [
                    "Step 1: Look at the person.",
                    "Step 2: Say: My name is, then say your name.",
                    "Step 3: You can stop after that."
                ]
            },
            {
                "id": "end_conversation",
                "title": "End a Conversation",
                "question": "How do I stop talking politely?",
                "steps": [
                    "Step 1: Say: I have to go now.",
                    "Step 2: Say: Bye.",
                    "Step 3: Walk away calmly."
                ]
            },
            {
                "id": "talk_to_new_person",
                "title": "Talk to New Person",
                "question": "What do I say to someone new?",
                "steps": [
                    "Step 1: Say hi.",
                    "Step 2: Say your name.",
                    "Step 3: Ask one simple question.",
                    "For example: What is your name? Or: Which class are you in?"
                ]
            },
            {
                "id": "dont_know_what_to_say",
                "title": "When You Don't Know What to Say",
                "question": "What if I don't know what to say?",
                "steps": [
                    "It is okay to be quiet.",
                    "You can say: I don't know.",
                    "Or: Can you repeat?",
                    "You can take your time."
                ]
            },
            {
                "id": "respond_to_greeting",
                "title": "Respond to a Greeting",
                "question": "What should I say if someone says hi?",
                "steps": [
                    "Step 1: Look at the person.",
                    "Step 2: Say hi or hello.",
                    "Step 3: You can stop there."
                ]
            }
        ]
    }

@app.get("/api/voice-commands")
async def get_voice_commands():
    """Get available voice commands from aura-ai.py"""
    return {
        "categories": [
            {
                "name": "Autism Support",
                "commands": [
                    "Practice conversation",
                    "Start routine morning/hygiene/study/bedtime",
                    "How do I greet someone?",
                    "How do I start a conversation?",
                    "How do I ask for help?",
                    "Speak slower/faster",
                    "Quieter/louder"
                ]
            },
            {
                "name": "Information",
                "commands": [
                    "What time is it?",
                    "What is today's date?",
                    "Weather in [city]",
                    "Wikipedia [topic]",
                    "Tell me about [topic]",
                    "Tell me a joke"
                ]
            },
            {
                "name": "Reminders & Tasks",
                "commands": [
                    "Remind me in [X] minutes to [task]",
                    "List reminders",
                    "Generate summary"
                ]
            },
            {
                "name": "System",
                "commands": [
                    "System report",
                    "Network info",
                    "Take screenshot",
                    "Open [application]",
                    "Search for [query]"
                ]
            }
        ]
    }

@app.get("/api/wikipedia/{topic}")
async def wikipedia_search(topic: str):
    """Wikipedia search matching aura-ai.py functionality"""
    try:
        import wikipedia
        wikipedia.set_lang("en")
        search_results = wikipedia.search(topic, results=1)
        if not search_results:
            return {"error": f"I couldn't find any Wikipedia articles about {topic}."}
        
        summary = wikipedia.summary(search_results[0], sentences=3, auto_suggest=False)
        return {
            "success": True,
            "topic": search_results[0],
            "summary": summary
        }
    except Exception as e:
        return {"error": f"Wikipedia search failed: {str(e)}"}

@app.get("/api/joke")
async def get_joke():
    """Get a random joke"""
    try:
        import pyjokes
        joke = pyjokes.get_joke()
        return {"joke": joke}
    except:
        jokes = [
            "Why did the scarecrow win an award? Because he was outstanding in his field!",
            "I told my computer I needed a break, and now it won't stop sending me KitKat ads.",
            "Why don't scientists trust atoms? Because they make up everything!"
        ]
        import random
        return {"joke": random.choice(jokes)}

@app.get("/api/time")
async def get_current_time():
    """Get current time"""
    from datetime import datetime
    now = datetime.now()
    return {
        "time": now.strftime("%I:%M %p"),
        "date": now.strftime("%A, %B %d, %Y"),
        "timestamp": now.isoformat()
    }

class VoiceReportRequest(BaseModel):
    email: str
    language: str = "en"  # en, te, hi

@app.post("/api/progress/voice-report")
async def send_voice_progress_report(request: VoiceReportRequest):
    """Generate voice progress report and send via email"""
    audio_file = None
    try:
        logger.info(f"Generating progress report for {request.email} in language: {request.language}")
        
        # Generate progress summary text in selected language
        report_text = generate_progress_report_text(request.language)
        logger.info(f"Generated report text ({len(report_text)} chars)")
        
        # Convert text to speech with high quality settings
        audio_file = text_to_speech(report_text, request.language)
        logger.info(f"Generated audio file: {audio_file}")
        
        # Verify audio file exists before sending
        if not os.path.exists(audio_file):
            raise Exception(f"Audio file not created: {audio_file}")
        
        file_size = os.path.getsize(audio_file)
        logger.info(f"Audio file size: {file_size} bytes")
        
        if file_size == 0:
            raise Exception(f"Audio file is empty: {audio_file}")
        
        # Get language name for subject
        lang_names = {"en": "English", "te": "Telugu", "hi": "Hindi"}
        lang_name = lang_names.get(request.language, "English")
        
        # Send email with audio attachment
        send_email_with_attachment(
            recipient_email=request.email,
            subject=f"Aura.ai - Your Progress Report ({lang_name})",
            body=report_text,
            audio_file=audio_file,
            language=request.language
        )
        
        logger.info(f"Email sent successfully to {request.email}")
        
        return {
            "success": True,
            "message": f"Progress report sent successfully to {request.email}",
            "language": lang_name,
            "audio_size": file_size
        }
    except Exception as e:
        logger.error(f"Error sending voice report: {e}")
        import traceback
        logger.error(traceback.format_exc())
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        # Cleanup temp file
        if audio_file and os.path.exists(audio_file):
            try:
                os.remove(audio_file)
                logger.info(f"Cleaned up temp file: {audio_file}")
            except Exception as e:
                logger.warning(f"Failed to cleanup temp file: {e}")

def generate_progress_report_text(language="en"):
    """Generate comprehensive progress report text in specified language"""
    now = datetime.now()
    
    # Language translations
    translations = {
        "en": {
            "title": "Aura.ai Progress Report",
            "game_performance": "GAME PERFORMANCE SUMMARY",
            "color_sorting": "Color Sorting Game",
            "step_order": "Step Order Game",
            "maze": "Maze Game",
            "total_games": "Total Games Played",
            "avg_accuracy": "Average Accuracy",
            "success_rate": "Success Rate",
            "avg_moves": "Average Moves",
            "routine_completion": "ROUTINE COMPLETION SUMMARY",
            "completed": "Completed",
            "times": "times",
            "avg_time": "Average Time",
            "seconds": "seconds",
            "no_routines": "No routines completed yet.",
            "overall_progress": "OVERALL PROGRESS",
            "total_activities": "Total Activities",
            "games_played": "Games Played",
            "routines_completed": "Routines Completed",
            "encouragement": "Keep up the great work! Every activity helps you learn and grow.",
            "continue": "Continue practicing daily for the best results.",
            "generated_by": "Generated by Aura.ai - Your Autism Support Companion"
        },
        "te": {
            "title": "ఔరా.ఏఐ పురోగతి నివేదిక",
            "game_performance": "ఆట పనితీరు సారాంశం",
            "color_sorting": "రంగు క్రమీకరణ ఆట",
            "step_order": "దశల క్రమం ఆట",
            "maze": "మేజ్ ఆట",
            "total_games": "మొత్తం ఆటలు ఆడారు",
            "avg_accuracy": "సగటు ఖచ్చితత్వం",
            "success_rate": "విజయ రేటు",
            "avg_moves": "సగటు కదలికలు",
            "routine_completion": "రొటీన్ పూర్తి సారాంశం",
            "completed": "పూర్తయింది",
            "times": "సార్లు",
            "avg_time": "సగటు సమయం",
            "seconds": "సెకన్లు",
            "no_routines": "ఇంకా రొటీన్లు పూర్తి చేయలేదు.",
            "overall_progress": "మొత్తం పురోగతి",
            "total_activities": "మొత్తం కార్యకలాపాలు",
            "games_played": "ఆటలు ఆడారు",
            "routines_completed": "రొటీన్లు పూర్తయ్యాయి",
            "encouragement": "చాలా బాగుంది! ప్రతి కార్యకలాపం మీకు నేర్చుకోవడానికి మరియు పెరగడానికి సహాయపడుతుంది.",
            "continue": "ఉత్తమ ఫలితాల కోసం ప్రతిరోజూ సాధన చేయండి.",
            "generated_by": "ఔరా.ఏఐ ద్వారా రూపొందించబడింది - మీ ఆటిజం సపోర్ట్ సహచరుడు"
        },
        "hi": {
            "title": "औरा.एआई प्रगति रिपोर्ट",
            "game_performance": "गेम प्रदर्शन सारांश",
            "color_sorting": "रंग सॉर्टिंग गेम",
            "step_order": "स्टेप ऑर्डर गेम",
            "maze": "भूलभुलैया गेम",
            "total_games": "कुल गेम खेले गए",
            "avg_accuracy": "औसत सटीकता",
            "success_rate": "सफलता दर",
            "avg_moves": "औसत चालें",
            "routine_completion": "रूटीन पूर्णता सारांश",
            "completed": "पूर्ण किया",
            "times": "बार",
            "avg_time": "औसत समय",
            "seconds": "सेकंड",
            "no_routines": "अभी तक कोई रूटीन पूरा नहीं किया गया।",
            "overall_progress": "समग्र प्रगति",
            "total_activities": "कुल गतिविधियां",
            "games_played": "खेले गए गेम",
            "routines_completed": "पूर्ण किए गए रूटीन",
            "encouragement": "बहुत बढ़िया काम! हर गतिविधि आपको सीखने और बढ़ने में मदद करती है।",
            "continue": "सर्वोत्तम परिणामों के लिए रोजाना अभ्यास जारी रखें।",
            "generated_by": "औरा.एआई द्वारा जेनरेट किया गया - आपका ऑटिज्म सपोर्ट साथी"
        }
    }
    
    t = translations.get(language, translations["en"])
    
    # Calculate game statistics
    game_stats_summary = {
        'color_sorting': {'total': 0, 'avg_accuracy': 0},
        'step_order': {'total': 0, 'success_rate': 0},
        'maze': {'total': 0, 'avg_moves': 0}
    }
    
    for game_type in game_stats_summary.keys():
        if game_type in user_data.get('game_stats', {}):
            games = user_data['game_stats'][game_type]
            game_stats_summary[game_type]['total'] = len(games)
            
            if game_type == 'color_sorting' and games:
                game_stats_summary[game_type]['avg_accuracy'] = sum(g.get('accuracy', 0) for g in games) / len(games)
            elif game_type == 'step_order' and games:
                success = sum(1 for g in games if g.get('correct', 0) > 0)
                game_stats_summary[game_type]['success_rate'] = (success / len(games)) * 100
            elif game_type == 'maze' and games:
                game_stats_summary[game_type]['avg_moves'] = sum(g.get('moves', 0) for g in games) / len(games)
    
    # Calculate routine statistics
    routine_stats = {}
    if 'routine_completions' in user_data:
        for completion in user_data['routine_completions']:
            routine_name = completion.get('routine_name', 'Unknown')
            if routine_name not in routine_stats:
                routine_stats[routine_name] = {'count': 0, 'total_time': 0}
            routine_stats[routine_name]['count'] += 1
            routine_stats[routine_name]['total_time'] += completion.get('time_taken', 0)
    
    # Generate report text with translations - CLEAN VERSION FOR SPEECH
    report = f"{t['title']}, {now.strftime('%B %d, %Y')}.\n\n"
    
    report += f"{t['game_performance']}.\n\n"
    
    report += f"{t['color_sorting']}.\n"
    report += f"{t['total_games']}: {game_stats_summary['color_sorting']['total']}.\n"
    if game_stats_summary['color_sorting']['total'] > 0:
        report += f"{t['avg_accuracy']}: {game_stats_summary['color_sorting']['avg_accuracy']:.1f} percent.\n"
    report += "\n"
    
    report += f"{t['step_order']}.\n"
    report += f"{t['total_games']}: {game_stats_summary['step_order']['total']}.\n"
    if game_stats_summary['step_order']['total'] > 0:
        report += f"{t['success_rate']}: {game_stats_summary['step_order']['success_rate']:.1f} percent.\n"
    report += "\n"
    
    report += f"{t['maze']}.\n"
    report += f"{t['total_games']}: {game_stats_summary['maze']['total']}.\n"
    if game_stats_summary['maze']['total'] > 0:
        report += f"{t['avg_moves']}: {game_stats_summary['maze']['avg_moves']:.1f}.\n"
    report += "\n"
    
    report += f"{t['routine_completion']}.\n\n"
    
    if routine_stats:
        for routine_name, stats in routine_stats.items():
            avg_time = stats['total_time'] / stats['count'] if stats['count'] > 0 else 0
            report += f"{routine_name}.\n"
            report += f"{t['completed']}: {stats['count']} {t['times']}.\n"
            report += f"{t['avg_time']}: {avg_time:.1f} {t['seconds']}.\n\n"
    else:
        report += f"{t['no_routines']}\n\n"
    
    total_games = sum(s['total'] for s in game_stats_summary.values())
    total_routines = sum(s['count'] for s in routine_stats.values())
    
    report += f"{t['overall_progress']}.\n\n"
    report += f"{t['total_activities']}: {total_games + total_routines}.\n"
    report += f"{t['games_played']}: {total_games}.\n"
    report += f"{t['routines_completed']}: {total_routines}.\n\n"
    
    report += f"{t['encouragement']}\n"
    report += f"{t['continue']}\n\n"
    report += t['generated_by']
    
    return report

def text_to_speech(text, language="en"):
    """Convert text to speech using gTTS with high quality settings"""
    try:
        from gtts import gTTS
        
        # Map language codes to gTTS codes with TLD options
        lang_config = {
            "en": {"lang": "en", "tld": "com"},        # English - US
            "te": {"lang": "te", "tld": "co.in"},      # Telugu - India
            "hi": {"lang": "hi", "tld": "co.in"}       # Hindi - India
        }
        
        config = lang_config.get(language, lang_config["en"])
        
        # Create a temporary file
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.mp3')
        temp_filename = temp_file.name
        temp_file.close()
        
        try:
            # Generate speech with optimal settings for clarity
            # Using tld (top level domain) for better regional voices
            tts = gTTS(
                text=text,
                lang=config["lang"],
                tld=config["tld"],
                slow=False
            )
            tts.save(temp_filename)
            logger.info(f"Generated TTS audio in {language} ({config['lang']}) - File: {temp_filename}")
            
            # Verify file was created and has content
            import os
            if os.path.exists(temp_filename) and os.path.getsize(temp_filename) > 0:
                logger.info(f"Audio file size: {os.path.getsize(temp_filename)} bytes")
                return temp_filename
            else:
                logger.error(f"Audio file not created or empty for language {language}")
                raise Exception(f"Failed to generate audio for {language}")
                
        except Exception as e:
            logger.error(f"Error generating TTS for {language}: {e}")
            # Fallback to English if language fails
            if language != "en":
                logger.info(f"Falling back to English for TTS")
                tts = gTTS(text=text, lang="en", tld="com", slow=False)
                tts.save(temp_filename)
                return temp_filename
            else:
                raise
        
        return temp_filename
    except ImportError:
        logger.error("gTTS not installed. Install with: pip install gTTS")
        raise HTTPException(status_code=500, detail="Text-to-speech library not installed")
    except Exception as e:
        logger.error(f"Error in text-to-speech conversion: {e}")
        raise

def send_email_with_attachment(recipient_email, subject, body, audio_file, language="en"):
    """Send email with audio attachment using SMTP"""
    try:
        lang_names = {"en": "English", "te": "Telugu", "hi": "Hindi"}
        # Create message
        msg = MIMEMultipart()
        msg['From'] = SENDER_EMAIL
        msg['To'] = recipient_email
        msg['Subject'] = subject
        
        # Add body
        body_html = f"""
        <html>
            <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
                <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h1 style="color: #6366f1; margin-bottom: 20px;">🎯 Your Aura.ai Progress Report</h1>
                    <pre style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; white-space: pre-wrap; font-family: monospace; font-size: 14px; line-height: 1.6;">{body}</pre>
                    <p style="margin-top: 20px; color: #666;">
                        <strong>📎 Audio Report Attached</strong><br>
                        Listen to your progress report in the attached audio file.
                    </p>
                    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
                    <p style="color: #9ca3af; font-size: 12px; text-align: center;">
                        This report was automatically generated by Aura.ai<br>
                        Your Autism Support Companion
                    </p>
                </div>
            </body>
        </html>
        """
        msg.attach(MIMEText(body_html, 'html'))
        
        # Attach audio file
        with open(audio_file, 'rb') as f:
            part = MIMEBase('application', 'octet-stream')
            part.set_payload(f.read())
            encoders.encode_base64(part)
            part.add_header(
                'Content-Disposition',
                f'attachment; filename=aura_ai_progress_report.mp3'
            )
            msg.attach(part)
        
        # Send email
        server = smtplib.SMTP('smtp.gmail.com', 587)
        server.starttls()
        server.login(SENDER_EMAIL, SENDER_PASSWORD)
        server.send_message(msg)
        server.quit()
        
        logger.info(f"Email sent successfully to {recipient_email}")
    except Exception as e:
        logger.error(f"Error sending email: {e}")
        raise

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
