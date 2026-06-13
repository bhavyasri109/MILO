import speech_recognition as sr
import pyttsx3
import webbrowser
import os
import schedule
import time
import pywhatkit
import requests
import pyautogui
from datetime import datetime, timedelta
from PIL import Image, ImageFilter, ImageEnhance
import subprocess
import pyperclip
import psutil
import pyjokes
import winsound
import socket
import platform
import json
import cv2
import numpy as np
import threading
from bs4 import BeautifulSoup
import ctypes
import re

# Facial emotion detection integration
try:
    from facial_emotion_integration import facial_detector, integrate_with_emotion_context
    FACIAL_DETECTION_AVAILABLE = True
    print("✅ Facial emotion detection module loaded")
except ImportError as e:
    FACIAL_DETECTION_AVAILABLE = False
    print(f"⚠️ Facial emotion detection not available: {e}")
    print("   Voice-based emotion detection will continue normally.")
import wikipedia
import sounddevice as sd
import soundfile as sf
import tempfile
import gc
import librosa
import warnings
warnings.filterwarnings('ignore')

# -*- coding: utf-8 -*-

# Optional import - wolframalpha has Python 3.14 compatibility issues
try:
    import wolframalpha
    WOLFRAMALPHA_AVAILABLE = True
except ImportError:
    WOLFRAMALPHA_AVAILABLE = False
    print("WARNING: Wolframalpha not available (Python 3.14 compatibility issue)")

# ======================== CONFIGURATION ========================
# ETHICAL DISCLAIMER:
# This is a learning and communication support tool for individuals on the autism spectrum.
# - It does NOT diagnose, treat, or replace clinical therapy
# - It uses supportive coaching language only
# - All emotional feedback is optional and can be disabled
# - No data is shared externally by default
# - User can request explanations for any system behavior

CONFIG = {
    "contacts": {
        "dad": "+917670917151",
        "potti": "+918919464367",
        "mom": "+917569973254",
        "hen": "+918885186283"
    },
    "app_paths": {
        "notepad": "notepad.exe",
        "calculator": "calc.exe",
        "paint": "mspaint.exe",
        "word": "WINWORD.EXE",
        "excel": "EXCEL.EXE",
        "powerpoint": "POWERPNT.EXE",
        "chrome": "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        "spotify": os.path.expandvars("C:\\Users\\%USERNAME%\\AppData\\Roaming\\Spotify\\Spotify.exe")
    },
    "api_keys": {
        "wolfram": "2676V3-J5QR3WVG7L",
        "weather": "YOUR_OPENWEATHER_API_KEY"  # Replace with your key
    },
    "settings": {
        "voice": "female",
        "speech_rate": 170,
        "clipboard_history_size": 15,
        "max_emails": 10,
        "priority_alerts": True
    },
    # AUTISM SPECTRUM SUPPORT SETTINGS (Sensory-Safe & Predictable)
    "autism_support": {
        "enabled": True,  # Enable autism-friendly adaptations
        "sensory_safe_mode": True,  # Reduce sudden sounds, slower speech
        "literal_language": True,  # Avoid idioms, sarcasm, metaphors
        "predictable_responses": True,  # Reduce randomness in replies
        "emotion_feedback_optional": True,  # Ask before giving emotional insights
        "slow_speech_rate": 140,  # Slower, clearer speech
        "reduced_volume": 0.7,  # Lower volume for sensory sensitivity
        "minimal_alerts": True,  # No sudden beeps or alerts
        "visual_cues": False,  # Future: show text alongside speech
        "social_practice_mode": False,  # Toggle for conversation practice
        "caregiver_summary": True,  # Generate daily summary for caregivers
        "routine_reminders": True,  # Enhanced daily living task support
    },
    "url_shortcuts": {
        "youtube": "https://www.youtube.com",
        "instagram": "https://www.instagram.com",
        "facebook": "https://www.facebook.com",
        "gmail": "https://mail.google.com",
        "github": "https://www.github.com",
        "google": "https://www.google.com",
        "maps": "https://www.google.com/maps",
        "drive": "https://drive.google.com",
        "calendar": "https://calendar.google.com"
    },
    "system_paths": {
        "email_script": os.path.expanduser("~/Desktop/py/emailsender.py"),
        "whatsapp_script": os.path.expanduser("~/Desktop/py/whatsapp_sender.py"),
        "shutdown_script": os.path.expanduser("~/Desktop/py/shutdown_scheduler.py")
    }
}

# Ensure script directories exist
for path_key in ["email_script", "whatsapp_script", "shutdown_script"]:
    dir_path = os.path.dirname(CONFIG["system_paths"][path_key])
    if not os.path.exists(dir_path):
        os.makedirs(dir_path)

# ====================== EMOTIONAL STATE SIGNAL DETECTION SYSTEM ======================
# NOTE: This detects communication patterns to provide supportive coaching.
# - It does NOT diagnose emotions or mental states
# - All feedback is optional and can be disabled
# - Signals are used to adapt communication style, not to label the user

emotion_context = {
    "current_state": "calm",  # Internal signal, not shown to user as label
    "history": [],
    "conversation_topics": [],
    "time_of_day_baseline": None,
    "user_preferences": {},
    "interaction_log": [],  # For caregiver summary (privacy-respecting)
    "routine_completion": {},  # Track daily tasks
    "social_practice_stats": {"turns": 0, "questions_asked": 0, "responses": 0},
    # SUPPORTIVE RESPONSE STYLES (Non-Clinical, Coaching Language)
    "response_styles": {
        "happy": {"prefix": "", "tone": "supportive", "rate": 150, "coaching": "It sounds like things are going well. "},
        "sad": {"prefix": "", "tone": "calm", "rate": 135, "coaching": "I notice your voice sounds quieter. Would you like to talk about it? "},
        "angry": {"prefix": "", "tone": "calm", "rate": 140, "coaching": "It sounds like this might feel overwhelming. Would a break help? "},
        "anxious": {"prefix": "", "tone": "steady", "rate": 135, "coaching": "Your voice sounds different. Would you like me to slow down? "},
        "stressed": {"prefix": "", "tone": "supportive", "rate": 140, "coaching": "This task seems challenging. Should we break it into smaller steps? "},
        "excited": {"prefix": "", "tone": "calm", "rate": 150, "coaching": "You sound energized. "},
        "curious": {"prefix": "", "tone": "clear", "rate": 145, "coaching": "Good question. "},
        "confused": {"prefix": "", "tone": "patient", "rate": 135, "coaching": "Would you like me to explain this differently? "},
        "tired": {"prefix": "", "tone": "gentle", "rate": 130, "coaching": "You might be feeling tired. Would a rest help? "},
        "calm": {"prefix": "", "tone": "steady", "rate": 145, "coaching": ""}
    }
}

# Daily living routines support (using existing reminder system)
DAILY_ROUTINES = {
    "morning": ["Wake up", "Brush teeth", "Get dressed", "Eat breakfast"],
    "hygiene": ["Wash hands", "Brush teeth", "Take shower", "Change clothes"],
    "study": ["Gather materials", "Review schedule", "Start first task", "Take break every 25 minutes"],
    "bedtime": ["Put away items", "Brush teeth", "Change into pajamas", "Set alarm"]
}

# Enhanced emotion keywords with context patterns
emotion_keywords = {
    "happy": ["happy", "excited", "joy", "great", "good", "awesome", "love", "amazing", "fantastic", "wonderful", "perfect", "excellent", "brilliant"],
    "sad": ["sad", "depressed", "bad", "upset", "down", "unhappy", "miserable", "disappointed", "regret", "lonely", "hurt"],
    "angry": ["angry", "annoyed", "mad", "frustrated", "furious", "pissed", "rage", "hate", "damn", "stupid"],
    "anxious": ["worried", "nervous", "anxious", "scared", "afraid", "concerned", "uneasy", "stressed out", "panic"],
    "stressed": ["busy", "overwhelmed", "deadline", "pressure", "rush", "hectic", "swamped", "chaotic"],
    "excited": ["can't wait", "pumped", "thrilled", "eager", "looking forward", "hyped", "psyched"],
    "curious": ["how", "why", "wonder", "confused", "what", "explain", "tell me", "who", "where", "when"],
    "confused": ["don't understand", "unclear", "confusing", "lost", "puzzled", "not sure", "no idea"],
    "tired": ["tired", "exhausted", "sleepy", "drained", "worn out", "fatigue", "beat"],
}

# Contextual emotion patterns
emotion_contexts = {
    "work_stress": {
        "triggers": ["work", "job", "boss", "deadline", "meeting", "project", "office", "presentation", "report"],
        "boost_emotions": ["stressed", "anxious", "tired"],
        "indicators": ["too much", "can't finish", "need to", "have to", "should"]
    },
    "personal_issues": {
        "triggers": ["family", "relationship", "friend", "partner", "girlfriend", "boyfriend", "wife", "husband"],
        "boost_emotions": ["sad", "anxious", "confused"],
        "indicators": ["fight", "argument", "broke up", "miss", "don't talk"]
    },
    "achievement": {
        "triggers": ["finished", "completed", "won", "passed", "succeeded", "achieved", "got", "promoted"],
        "boost_emotions": ["happy", "excited"],
        "indicators": ["finally", "yes", "done", "success"]
    },
    "learning": {
        "triggers": ["learn", "study", "course", "tutorial", "book", "lesson", "exam", "test"],
        "boost_emotions": ["curious", "confused", "stressed"],
        "indicators": ["understand", "difficult", "hard", "complicated"]
    },
    "health": {
        "triggers": ["sick", "pain", "hurt", "doctor", "hospital", "headache", "stomach", "fever"],
        "boost_emotions": ["tired", "sad", "anxious"],
        "indicators": ["feel", "not well", "better", "worse"]
    },
    "time_pressure": {
        "triggers": ["hurry", "quick", "fast", "urgent", "asap", "now", "immediately", "soon"],
        "boost_emotions": ["stressed", "anxious"],
        "indicators": ["late", "running out", "need", "must"]
    }
}

def detect_emotion(text, audio_features=None):
    """
    COMMUNICATION PATTERN ANALYSIS (Non-Clinical Support Tool)
    
    Purpose: Detect communication signals to provide supportive coaching
    - NOT for diagnosis or clinical assessment
    - Signals help adapt system responses to user needs
    - All feedback to user is optional and non-judgmental
    
    Returns: Internal state signal (used for coaching, not shown as label)
    """
    text_lower = text.lower()
    
    # Internal scoring for communication pattern signals
    # Note: These are NOT clinical diagnoses, just pattern matching for support
    emotion_scores = {
        "happy": 0,
        "sad": 0,
        "angry": 0,
        "anxious": 0,
        "stressed": 0,
        "excited": 0,
        "curious": 0,
        "confused": 0,
        "tired": 0,
        "normal": 0
    }
    
    # ==================== CONTEXTUAL ANALYSIS (30% weight) ====================
    # Analyze what the user is talking about, not just how they're saying it
    
    # 1. Identify conversation context/topic
    detected_context = None
    context_score = 0
    
    for context_name, context_data in emotion_contexts.items():
        # Count trigger words in the text
        trigger_count = sum(1 for trigger in context_data["triggers"] if trigger in text_lower)
        indicator_count = sum(1 for indicator in context_data["indicators"] if indicator in text_lower)
        
        total_context_match = trigger_count * 2 + indicator_count
        
        if total_context_match > context_score:
            context_score = total_context_match
            detected_context = context_name
    
    # 2. Boost emotions based on detected context
    if detected_context and context_score > 0:
        context_data = emotion_contexts[detected_context]
        boost_amount = min(context_score * 2, 8)  # Cap at 8 points
        
        for emotion in context_data["boost_emotions"]:
            if emotion in emotion_scores:
                emotion_scores[emotion] += boost_amount
        
        print(f"🔍 Context Detected: {detected_context.upper()} (confidence: {context_score})")
        # Store topic for conversation continuity
        if detected_context not in emotion_context["conversation_topics"]:
            emotion_context["conversation_topics"].append(detected_context)
            if len(emotion_context["conversation_topics"]) > 5:
                emotion_context["conversation_topics"] = emotion_context["conversation_topics"][-5:]
    
    # 3. Analyze sentence structure and patterns
    # Negative patterns
    if any(pattern in text_lower for pattern in ["can't", "cannot", "won't", "don't want", "hate when", "sick of"]):
        emotion_scores["angry"] += 2
        emotion_scores["stressed"] += 2
    
    if any(pattern in text_lower for pattern in ["not sure", "don't know", "maybe", "i think", "probably"]):
        emotion_scores["confused"] += 3
        emotion_scores["anxious"] += 1
    
    # Time-related stress
    if any(word in text_lower for word in ["deadline", "running out", "late", "hurry", "urgent"]):
        emotion_scores["stressed"] += 4
        emotion_scores["anxious"] += 3
    
    # Overwhelm patterns
    if any(pattern in text_lower for pattern in ["too much", "so many", "overwhelmed", "can't handle", "too hard"]):
        emotion_scores["stressed"] += 4
        emotion_scores["tired"] += 2
    
    # Positive achievements
    if any(word in text_lower for word in ["finally", "succeeded", "won", "passed", "finished", "completed"]):
        emotion_scores["happy"] += 3
        emotion_scores["excited"] += 2
    
    # Future anticipation
    if any(pattern in text_lower for pattern in ["can't wait", "looking forward", "excited for", "hope"]):
        emotion_scores["excited"] += 4
        emotion_scores["happy"] += 2
    
    # Worry/anxiety patterns
    if any(word in text_lower for word in ["worried", "afraid", "scared", "nervous", "what if"]):
        emotion_scores["anxious"] += 4
        emotion_scores["stressed"] += 2
    
    # ==================== AUDIO-BASED ANALYSIS (40% weight) ====================
    if audio_features:
        pitch = audio_features.get('pitch', 150)
        pitch_var = audio_features.get('pitch_variation', 0)
        energy = audio_features.get('energy', 0.3)
        energy_var = audio_features.get('energy_variation', 0)
        speaking_rate = audio_features.get('speaking_rate', 3.0)
        tempo = audio_features.get('tempo', 120)
        pause_ratio = audio_features.get('pause_ratio', 0.2)
        brightness = audio_features.get('voice_brightness', 0)
        roughness = audio_features.get('voice_roughness', 0)
        spectral = audio_features.get('spectral_brightness', 0)
        tremor = audio_features.get('tremor', 0)
        
        # HAPPY/EXCITED indicators
        if pitch > 200 and energy > 0.6:
            emotion_scores["happy"] += 5
            emotion_scores["excited"] += 3
        elif pitch > 180 and energy > 0.45:
            emotion_scores["happy"] += 3
        
        # High pitch variation = excitement/enthusiasm
        if pitch_var > 30:
            emotion_scores["excited"] += 3
            emotion_scores["happy"] += 2
        
        # Bright voice = positive emotion
        if brightness > 0:
            emotion_scores["happy"] += 2
            emotion_scores["excited"] += 1
        if spectral > 2.0:
            emotion_scores["happy"] += 1
        
        # Fast tempo = energetic/excited
        if tempo > 140:
            emotion_scores["excited"] += 3
            emotion_scores["happy"] += 1
        
        # SAD/TIRED indicators
        if pitch < 140 and energy < 0.25:
            emotion_scores["sad"] += 5
            emotion_scores["tired"] += 3
        elif pitch < 150 and energy < 0.35:
            emotion_scores["sad"] += 3
        
        # Low energy = sadness/tiredness
        if energy < 0.25:
            emotion_scores["tired"] += 4
            emotion_scores["sad"] += 2
        
        # Many pauses = hesitation/sadness/tiredness
        if pause_ratio > 0.4:
            emotion_scores["sad"] += 2
            emotion_scores["tired"] += 2
            emotion_scores["confused"] += 1
        
        # Slow tempo = sadness/tiredness
        if tempo < 100:
            emotion_scores["sad"] += 2
            emotion_scores["tired"] += 3
        
        # Low pitch variation = monotone/depressed/tired
        if pitch_var < 10:
            emotion_scores["sad"] += 2
            emotion_scores["tired"] += 2
        
        # ANGRY/STRESSED indicators
        if energy > 0.75 and speaking_rate > 5.0:
            emotion_scores["angry"] += 5
            emotion_scores["stressed"] += 3
        elif energy > 0.65 and speaking_rate > 4.0:
            emotion_scores["angry"] += 3
            emotion_scores["stressed"] += 2
        
        # High energy variation = agitation/stress
        if energy_var > 0.5:
            emotion_scores["angry"] += 3
            emotion_scores["stressed"] += 3
        
        # Voice roughness = stress/anger/tiredness
        if roughness > 15:
            emotion_scores["angry"] += 2
            emotion_scores["stressed"] += 2
        
        # Fast tempo with high energy = anger/stress
        if tempo > 150 and energy > 0.6:
            emotion_scores["angry"] += 2
            emotion_scores["stressed"] += 2
        
        # Very fast speaking = stress/anxiety
        if speaking_rate > 6.0:
            emotion_scores["stressed"] += 3
            emotion_scores["anxious"] += 2
        
        # ANXIOUS indicators
        # Voice tremor = nervousness/anxiety
        if tremor > 0.15:
            emotion_scores["anxious"] += 4
            emotion_scores["stressed"] += 2
            emotion_scores["happy"] -= 2
        
        # Moderate pitch with tremor = anxiety
        if 140 < pitch < 180 and tremor > 0.1:
            emotion_scores["anxious"] += 3
        
        # CURIOUS/CONFUSED indicators
        if 150 <= pitch <= 200 and energy > 0.3:
            emotion_scores["curious"] += 2
        
        # Moderate pitch variation = engagement/curiosity
        if 15 <= pitch_var <= 30:
            emotion_scores["curious"] += 1
    
    # ==================== TEXT-BASED ANALYSIS (30% weight) ====================
    # Keyword matching with weighted scoring
    for mood, keywords in emotion_keywords.items():
        keyword_count = sum(1 for keyword in keywords if keyword in text_lower)
        if keyword_count > 0:
            emotion_scores[mood] += keyword_count * 2
    
    # Question marks indicate curiosity or confusion
    question_count = text.count("?")
    if question_count > 0:
        if any(word in text_lower for word in ["why", "how", "what", "when", "where"]):
            emotion_scores["curious"] += question_count * 2
        else:
            emotion_scores["confused"] += question_count
    
    # Positive/negative word counting
    positive_words = ["good", "great", "excellent", "wonderful", "fantastic", "awesome", "perfect", "love", "amazing", "brilliant", "nice", "beautiful", "incredible"]
    negative_words = ["bad", "terrible", "awful", "hate", "horrible", "worst", "sucks", "annoying", "frustrating", "disappointed", "failed", "wrong"]
    
    pos_count = sum(1 for word in positive_words if word in text_lower)
    neg_count = sum(1 for word in negative_words if word in text_lower)
    
    emotion_scores["happy"] += pos_count * 2
    emotion_scores["sad"] += neg_count * 2
    
    # Exclamation marks can indicate strong emotions
    exclamation_count = text.count("!")
    if exclamation_count > 0:
        if emotion_scores["happy"] + emotion_scores["excited"] > emotion_scores["angry"] + emotion_scores["stressed"]:
            emotion_scores["excited"] += exclamation_count * 2
            emotion_scores["happy"] += exclamation_count
        else:
            emotion_scores["angry"] += exclamation_count * 2
            emotion_scores["stressed"] += exclamation_count
    
    # ALL CAPS indicates strong emotion
    if text.isupper() and len(text) > 5:
        if emotion_scores["happy"] > emotion_scores["angry"]:
            emotion_scores["excited"] += 3
        else:
            emotion_scores["angry"] += 3
    
    # ==================== CONVERSATION CONTEXT (Additional insights) ====================
    # Analyze recent emotional history
    if len(emotion_context["history"]) >= 2:
        recent_moods = [mood for _, mood in emotion_context["history"][-3:]]
        
        # Emotional momentum - if user has been in a mood, likely to continue
        for mood in set(recent_moods):
            mood_frequency = recent_moods.count(mood)
            if mood_frequency >= 2 and mood in emotion_scores:
                emotion_scores[mood] += mood_frequency
        
        # Emotional transition patterns
        if "sad" in recent_moods and "angry" in recent_moods:
            emotion_scores["stressed"] += 2  # Sad + angry often = stressed
    
    # Topic continuity - if discussing same topic, maintain emotional continuity
    if detected_context and detected_context in emotion_context["conversation_topics"][-2:]:
        # User is continuing previous topic, boost consistency
        current_mood = emotion_context.get("current_mood", "normal")
        if current_mood in emotion_scores:
            emotion_scores[current_mood] += 1
    
    # ==================== FINAL EMOTION DETERMINATION ====================
    # Find the emotion with the highest score
    max_score = max(emotion_scores.values())
    
    # If no clear winner, return normal
    if max_score == 0:
        return "normal"
    
    # Get emotion with highest score
    detected_emotion = max(emotion_scores.items(), key=lambda x: x[1])[0]
    
    # Debug output with top 3 emotions
    sorted_emotions = sorted(emotion_scores.items(), key=lambda x: x[1], reverse=True)[:3]
    print(f"📊 Top Emotions: {', '.join([f'{e}:{s}' for e, s in sorted_emotions if s > 0])}")
    if detected_context:
        print(f"📝 Topic: {detected_context}")
    
    return detected_emotion

def update_emotion_context(command, audio_features=None):
    """Update communication state signal (internal use only, not shown to user as label)"""
    state_signal = detect_emotion(command, audio_features)
    
    # Integrate facial emotion data if available
    if FACIAL_DETECTION_AVAILABLE:
        combined_signal = integrate_with_emotion_context(emotion_context)
        if combined_signal and combined_signal != state_signal:
            print(f"🔄 Combined emotion: Voice={state_signal}, Facial={combined_signal}")
            state_signal = combined_signal
    
    emotion_context["current_state"] = state_signal
    timestamp = datetime.now().strftime("%H:%M")
    emotion_context["history"].append((timestamp, state_signal))
    
    # Log interaction for caregiver summary (if enabled)
    if CONFIG["autism_support"]["caregiver_summary"]:
        emotion_context["interaction_log"].append({
            "time": timestamp,
            "duration": 1,  # Will be updated with actual duration
            "topic": emotion_context.get("conversation_topics", [])[-1] if emotion_context.get("conversation_topics") else "general"
        })
    
    # Keep only last 10 entries
    if len(emotion_context["history"]) > 10:
        emotion_context["history"] = emotion_context["history"][-10:]
    if len(emotion_context["interaction_log"]) > 50:
        emotion_context["interaction_log"] = emotion_context["interaction_log"][-50:]
    
    return state_signal

def configure_voice(engine):
    """Configure voice for sensory-safe, predictable communication"""
    state_signal = emotion_context["current_state"]
    style = emotion_context["response_styles"].get(state_signal, emotion_context["response_styles"]["calm"])
    
    # Set voice properties
    voices = engine.getProperty('voices')
    if CONFIG["settings"]["voice"] == "female":
        engine.setProperty('voice', voices[1].id)
    else:
        engine.setProperty('voice', voices[0].id)
    
    # Apply autism-friendly speech settings if enabled
    if CONFIG["autism_support"]["enabled"] and CONFIG["autism_support"]["sensory_safe_mode"]:
        # Use slower, more predictable speech rate
        speech_rate = CONFIG["autism_support"]["slow_speech_rate"]
        engine.setProperty('rate', speech_rate)
        engine.setProperty('volume', CONFIG["autism_support"]["reduced_volume"])
    else:
        engine.setProperty('rate', style["rate"])
        engine.setProperty('volume', 1.0)
    
    return style["tone"]

def generate_empathetic_response(command):
    """
    SUPPORTIVE COACHING RESPONSE GENERATOR (Autism-Friendly)
    
    Features:
    - Uses literal, clear language (no idioms or sarcasm)
    - Offers optional suggestions, never mandatory advice
    - Predictable structure and phrasing
    - Non-judgmental and supportive tone
    
    IMPORTANT: Only returns responses for EXPLICIT emotional content in the command,
    NOT for detected emotion patterns from voice. This prevents blocking normal commands.
    """
    state_signal = emotion_context["current_state"]
    style = emotion_context["response_styles"].get(state_signal, {})
    text_lower = command.lower()
    
    # Check if emotion feedback is disabled
    if not CONFIG["autism_support"].get("emotion_feedback_optional", True):
        return None
    
    # ONLY respond to explicit emotional keywords in the command itself
    # Do NOT respond based on detected emotional state from voice analysis
    # This ensures normal commands like "what time is it" get processed
    
    emotional_phrases = [
        "tired", "exhausted", "bad day", "terrible day", "feeling", "feel",
        "alone", "lonely", "hate", "love", "thank", "friend", "sad", "happy",
        "angry", "frustrated", "stressed", "anxious", "worried", "upset"
    ]
    
    # If command doesn't contain explicit emotional content, return None
    if not any(phrase in text_lower for phrase in emotional_phrases):
        return None
    
    # Get conversation context if available
    current_topics = emotion_context.get("conversation_topics", [])
    recent_topic = current_topics[-1] if current_topics else None
    
    # Context-aware supportive responses (literal, no idioms)
    if recent_topic == "work_stress":
        if state_signal in ["stressed", "anxious"]:
            # Use literal language, offer specific options
            if CONFIG["autism_support"]["predictable_responses"]:
                return f"{style.get('coaching', '')}Work tasks can feel difficult. I can help you make a list, set break reminders, or find calming sounds. Which would help?"
            responses = [
                f"{style.get('coaching', '')}Work can be overwhelming. Would you like me to set a reminder to take breaks?",
                f"{style.get('coaching', '')}I understand work pressure is tough. How about some calming music?",
                f"{style.get('coaching', '')}Let's prioritize. What's the most urgent task right now?"
            ]
            return responses[0] if CONFIG["autism_support"]["predictable_responses"] else responses[hash(command) % len(responses)]
    
    elif recent_topic == "personal_issues":
        if state_signal in ["sad", "anxious"]:
            responses = [
                f"{style.get('prefix', '')}Relationships can be complicated. Remember, it's okay to feel this way.",
                f"{style.get('prefix', '')}I'm here to listen. Would talking more help?",
                f"{style.get('prefix', '')}Sometimes we need time to process. Take care of yourself."
            ]
            return responses[hash(command) % len(responses)]
    
    elif recent_topic == "achievement":
        if state_signal in ["happy", "excited"]:
            responses = [
                f"{style.get('prefix', '')}That's incredible! You should be proud of yourself!",
                f"{style.get('prefix', '')}Amazing work! Your hard work paid off!",
                f"{style.get('prefix', '')}Congratulations! This calls for celebration!"
            ]
            return responses[hash(command) % len(responses)]
    
    elif recent_topic == "learning":
        if state_signal == "confused":
            return f"{style.get('prefix', '')}Learning new things takes time. Would you like me to search for tutorials?"
        elif state_signal == "curious":
            return f"{style.get('prefix', '')}That's a great question! Let me help you find answers."
    
    elif recent_topic == "health":
        if state_signal in ["tired", "sad"]:
            return f"{style.get('prefix', '')}Your health comes first. Make sure you're taking care of yourself."
    
    # Context-aware emotional responses (only for explicit emotional content)
    if "tired" in text_lower or "exhausted" in text_lower:
        return f"{style.get('prefix', '')}You sound exhausted. How about some relaxing music or a break reminder?"
    
    elif "stressed" in text_lower or "overwhelmed" in text_lower:
        return f"{style.get('prefix', '')}I can sense you're stressed. Let's tackle this one step at a time."
    
    elif "anxious" in text_lower or "worried" in text_lower or "nervous" in text_lower:
        return f"{style.get('prefix', '')}Take a deep breath. I'm here to help you through this."
    
    elif "bad day" in text_lower or "terrible day" in text_lower:
        return f"{style.get('prefix', '')}I'm sorry you're having a rough day. Would you like a joke to lighten the mood?"
    
    elif "excited" in text_lower or "can't wait" in text_lower:
        return f"{style.get('prefix', '')}Your enthusiasm is contagious! That's wonderful!"
    
    elif "love" in text_lower and ("you" in text_lower or "this" in text_lower):
        return f"{style.get('prefix', '')}That's beautiful! Love makes everything better."
    
    elif "alone" in text_lower or "lonely" in text_lower:
        return f"{style.get('prefix', '')}You're never alone. I'm always here for you, anytime you need."
    
    elif "angry" in text_lower or "frustrated" in text_lower or "hate" in text_lower:
        return f"{style.get('prefix', '')}I can tell you're frustrated. Let's take a moment to breathe."
    
    elif "thank" in text_lower or "thanks" in text_lower:
        return f"{style.get('prefix', '')}You're very welcome! I'm always happy to help."
    
    elif "friend" in text_lower:
        return f"{style.get('prefix', '')}I'm honored to be your friend. That's exactly why I'm here!"
    
    elif "confused" in text_lower or "don't understand" in text_lower:
        return f"{style.get('prefix', '')}I understand it's confusing. Let me help clarify things for you."
    
    elif "help" in text_lower and ("need" in text_lower or "please" in text_lower):
        return f"{style.get('prefix', '')}Of course I'll help. Tell me what you need."
    
    # No explicit emotional content found - return None to process command normally
    return None

def empathetic_speak(engine, text, priority="normal"):
    """Speech function that creates fresh TTS instance to prevent Windows audio suppression"""
    import gc
    
    # Get current state signal for tone
    current_state = emotion_context["current_state"]
    style = emotion_context["response_styles"].get(current_state, emotion_context["response_styles"]["calm"])
    
    print(f"[{style['tone'].upper()}] Jarvis: {text}")
    
    # Windows SAPI5 seems to cache/suppress audio. Force complete reinitialization.
    # First, clear any COM references
    gc.collect()
    
    # Create completely fresh TTS engine instance
    try:
        tts = pyttsx3.init('sapi5', debug=False)
    except:
        try:
            tts = pyttsx3.init(debug=False)
        except:
            tts = pyttsx3.init()
    
    # Configure voice based on mood - must be done each time
    try:
        voices = tts.getProperty('voices')
        if CONFIG["settings"]["voice"] == "female" and len(voices) > 1:
            tts.setProperty('voice', voices[1].id)
        else:
            tts.setProperty('voice', voices[0].id)
    except:
        pass
    
    # Set speech properties
    try:
        tts.setProperty('rate', style["rate"])
        tts.setProperty('volume', 1.0)
    except:
        pass
    
    # Queue and execute speech
    tts.say(text)
    tts.runAndWait()
    
    # Force cleanup - critical for Windows to release audio
    try:
        tts.stop()
    except:
        pass
    
    # Delete engine reference
    try:
        del tts
    except:
        pass
    
    # Force garbage collection to release COM objects
    gc.collect()
    
    # Critical: Give Windows time to fully release audio device
    time.sleep(1.5)

    # Beep for important alerts (disabled in sensory-safe mode)
    if priority == "alert" and CONFIG["settings"]["priority_alerts"]:
        # Skip beep if sensory-safe mode enabled (no sudden sounds)
        if not CONFIG["autism_support"].get("minimal_alerts", True):
            try:
                winsound.Beep(1000, 300)
                time.sleep(0.3)
            except:
                pass

# ====================== MEDIA & CONTENT FUNCTIONS ======================
def play_youtube_video(command):
    try:
        # Extract search query from command
        if "play youtube video about" in command:
            query = command.split("about")[1].strip()
        elif "play" in command and "on youtube" in command:
            query = command.split("play")[1].split("on youtube")[0].strip()
        else:
            query = command.replace("play", "").replace("youtube", "").strip()
        
        if not query:
            empathetic_speak(engine, "What would you like me to play on YouTube?")
            query = listen()
            if not query:
                return
        
        # Construct YouTube search URL
        search_url = f"https://www.youtube.com/results?search_query={query.replace(' ', '+')}"
        
        # Open YouTube search results
        webbrowser.open(search_url)
        empathetic_speak(engine, f"Playing YouTube videos about {query}")
        
        # Wait for page to load and play first result
        time.sleep(3)
        pyautogui.click(x=500, y=500)  # Click to focus browser
        pyautogui.hotkey('tab')  # Navigate to first video
        pyautogui.hotkey('enter')  # Play the video
        
    except Exception as e:
        print(f"WARNING: YouTube playback error: {e}")
        empathetic_speak(engine, "Sorry, I couldn't play the YouTube video", "alert")

def play_music(command):
    try:
        # Extract song name from command
        if "play" in command and ("song" in command or "music" in command):
            song = command.split("play")[1].split("song")[0].strip()
            if not song:
                song = command.split("play")[1].split("music")[0].strip()
        else:
            song = command.replace("play", "").strip()
        
        if not song:
            empathetic_speak(engine, "What song would you like me to play?")
            song = listen()
            if not song:
                return
        
        empathetic_speak(engine, f"Playing {song} on YouTube")
        pywhatkit.playonyt(song)
        
    except Exception as e:
        print(f"WARNING: Music playback error: {e}")
        empathetic_speak(engine, "Sorry, I couldn't play the music", "alert")

# ====================== MAIN FUNCTIONALITY ======================
# Global engine variable (not initialized - we create fresh engines per speak call)
engine = None

# Global variable to store last audio features
last_audio_features = None

# Clipboard history
clipboard_history = []

def read_clipboard():
    text = pyperclip.paste()
    if text.strip():
        clipboard_history.append(text)
        if len(clipboard_history) > CONFIG["settings"]["clipboard_history_size"]:
            clipboard_history.pop(0)
        empathetic_speak(engine, f"Clipboard: {text[:100]}{'...' if len(text) > 100 else ''}")
    else:
        empathetic_speak(engine, "Clipboard is empty")

def show_clipboard_history():
    if not clipboard_history:
        empathetic_speak(engine, "Clipboard history is empty")
        return

    empathetic_speak(engine, f"Clipboard history: {len(clipboard_history)} items")
    for i, item in enumerate(clipboard_history[-3:], 1):
        empathetic_speak(engine, f"{i}. {item[:50]}{'...' if len(item) > 50 else ''}")

def open_website_or_search(command):
    original_command = command
    command = command.replace("open", "").replace("go to", "").replace("launch", "").strip()

    # Website shortcuts
    site_map = CONFIG["url_shortcuts"]
    if command in site_map:
        webbrowser.open(site_map[command])
        empathetic_speak(engine, f"Opening {command}")
        return

    # Special search cases
    if "search" in original_command:
        query = original_command.replace("search", "").strip()
        if not query:
            webbrowser.open(site_map["google"])
            empathetic_speak(engine, "Opening Google")
        else:
            pywhatkit.search(query)
            empathetic_speak(engine, f"Searching for {query}")
    else:
        # Check if it's a domain
        if any(ext in command for ext in [".com", ".org", ".net", ".in", ".io"]):
            if not command.startswith("http"):
                command = "https://" + command
            webbrowser.open(command)
            empathetic_speak(engine, f"Opening {command}")
        else:
            pywhatkit.search(original_command)
            empathetic_speak(engine, "Searching the web")

def open_application(command):
    app_name = command.replace("open", "").replace("launch", "").strip().lower()
    app_paths = CONFIG["app_paths"]

    # Check if it's a mapped application
    if app_name in app_paths:
        try:
            os.startfile(app_paths[app_name])
            empathetic_speak(engine, f"Opening {app_name}")
            return
        except Exception as e:
            print(f"WARNING: App launch error: {e}")

    # Try system launch
    try:
        os.system(f"start {app_name}")
        empathetic_speak(engine, f"Opening {app_name}")
    except:
        # Fallback to web search
        open_website_or_search(app_name)

def wolfram_query(query):
    if not WOLFRAMALPHA_AVAILABLE:
        empathetic_speak(engine, "Wolfram Alpha is not available. Try searching the web instead.", "alert")
        return
    
    try:
        client = wolframalpha.Client(CONFIG["api_keys"]["wolfram"])
        res = client.query(query)

        if not hasattr(res, 'pods'):
            empathetic_speak(engine, "Wolfram Alpha didn't return pods.")
            return

        found = False
        for pod in res.pods:
            print(f"📦 Pod: {pod.title}")
            if hasattr(pod, 'subpods'):
                for sub in pod.subpods:
                    if hasattr(sub, 'plaintext') and sub.plaintext:
                        print(f"   ➤ {sub.plaintext}")
                        if pod.title.lower() in ["result", "solution", "definite integral", "exact result"]:
                            empathetic_speak(engine, f"According to Wolfram Alpha: {sub.plaintext.strip()}")
                            found = True
                            break
                if found:
                    break

        if not found:
            empathetic_speak(engine, "Wolfram Alpha didn't return a usable answer.")

    except Exception as e:
        print(f"WARNING: Exception caught: {str(e)}")
        empathetic_speak(engine, "I couldn't get an answer from Wolfram Alpha.", "alert")

def create_reminder(minutes, message):
    try:
        minutes = int(minutes)
        reminder_time = datetime.now() + timedelta(minutes=minutes)
        schedule.every().day.at(reminder_time.strftime("%H:%M")).do(
            lambda: empathetic_speak(engine, f"⏰ Reminder: {message}", "alert")
        )
        empathetic_speak(engine, f"Reminder set for {minutes} minutes from now: '{message}'")
    except:
        empathetic_speak(engine, "Couldn't set reminder. Please try: 'remind me in 10 minutes to take a break'")

def list_reminders():
    if not schedule.jobs:
        empathetic_speak(engine, "No active reminders")
        return

    empathetic_speak(engine, f"You have {len(schedule.jobs)} active reminders:")
    for i, job in enumerate(schedule.jobs, 1):
        empathetic_speak(engine, f"{i}. At {job.next_run.strftime('%H:%M')}: {job.job_func.args[0]}")

conversation_context = []

def get_wikipedia_summary(query):
    try:
        # Set language to English
        wikipedia.set_lang("en")
        # Search with auto-suggest to handle typos
        search_results = wikipedia.search(query, results=1)
        if not search_results:
            return f"I couldn't find any Wikipedia articles about {query}."
        
        # Get summary of first result
        summary = wikipedia.summary(search_results[0], sentences=3, auto_suggest=False)
        return f"According to Wikipedia: {summary}"
    except wikipedia.exceptions.DisambiguationError as e:
        return f"Multiple results found. Can you be more specific? Options: {', '.join(e.options[:5])}"
    except wikipedia.exceptions.PageError:
        return f"I couldn't find a Wikipedia page for {query}."
    except requests.exceptions.ConnectionError:
        return "I cannot connect to Wikipedia. Please check your internet connection."
    except Exception as e:
        print(f"Wikipedia error: {e}")
        return f"I couldn't get information about {query} from Wikipedia."

def get_weather(city):
    try:
        api_key = CONFIG["api_keys"]["weather"]
        if api_key == "YOUR_OPENWEATHER_API_KEY":
            return "Please configure your OpenWeather API key first."
        
        base_url = "http://api.openweathermap.org/data/2.5/weather?"
        complete_url = f"{base_url}q={city}&appid={api_key}&units=metric"
        
        response = requests.get(complete_url)
        data = response.json()
        
        if data["cod"] != 200:
            return "Couldn't retrieve weather information."
        
        main = data["main"]
        weather_desc = data["weather"][0]["description"]
        temp = main["temp"]
        feels_like = main["feels_like"]
        humidity = main["humidity"]
        
        return (f"Weather in {city}: {weather_desc.capitalize()}, "
                f"{temp}°C (feels like {feels_like}°C), "
                f"Humidity: {humidity}%")
    except:
        return "Couldn't retrieve weather information."

def lock_workstation():
    try:
        if platform.system() == "Windows":
            ctypes.windll.user32.LockWorkStation()
            empathetic_speak(engine, "Workstation locked")
        else:
            empathetic_speak(engine, "Locking not supported on this OS")
    except Exception as e:
        empathetic_speak(engine, f"Couldn't lock workstation: {str(e)}", "alert")

def system_health_check():
    # Check disk space
    disk = psutil.disk_usage('/')
    if disk.percent > 90:
        empathetic_speak(engine, "WARNING: Disk space critically low!", "alert")

    # Check memory
    mem = psutil.virtual_memory()
    if mem.percent > 90:
        empathetic_speak(engine, "WARNING: Memory usage critically high!", "alert")

    # Check CPU temperature
    try:
        temps = psutil.sensors_temperatures()
        if 'coretemp' in temps:
            for entry in temps['coretemp']:
                if entry.current > 85:
                    empathetic_speak(engine, f"WARNING: CPU temperature high at {entry.current} degrees Celsius", "alert")
                    break
    except:
        pass

    empathetic_speak(engine, "System health check completed")

def get_web_summary(url):
    try:
        response = requests.get(url, timeout=10)
        soup = BeautifulSoup(response.text, 'html.parser')

        # Get title
        title = soup.title.string if soup.title else "No title"

        # Get first paragraph
        paragraph = ""
        for p in soup.find_all('p'):
            if len(p.text) > 100:
                paragraph = p.text[:300] + "..." if len(p.text) > 300 else p.text
                break

        summary = f"Page title: {title}. Summary: {paragraph}"
        empathetic_speak(engine, summary)
    except Exception as e:
        empathetic_speak(engine, f"Couldn't retrieve page summary: {str(e)}", "alert")

def tell_joke():
    joke = pyjokes.get_joke()
    empathetic_speak(engine, joke)

# ====================== AUTISM SUPPORT FEATURES ======================

def social_practice_mode():
    """
    SOCIAL SKILL PRACTICE MODE - Step-by-step communication training
    
    Provides literal, clear instructions for basic social interactions:
    - Greetings, introductions, asking for help
    - Starting and ending conversations
    - Responding appropriately
    
    This is PRACTICE ONLY, not therapy or clinical intervention.
    """
    empathetic_speak(engine, "Starting communication practice mode. I will teach you how to talk in different situations. You can ask questions or say exit to stop.")
    
    # 10 specific practice scenarios for autism support
    practice_scenarios = {
        "greet classmate": {
            "question": "How do I greet my classmate?",
            "steps": [
                "Step 1: Look at the person.",
                "Step 2: Smile a little. This is optional.",
                "Step 3: Say hi or hello.",
                "Step 4: Wait for their reply."
            ]
        },
        "start conversation": {
            "question": "How do I start talking to someone?",
            "steps": [
                "Step 1: Stand near the person.",
                "Step 2: Say hi.",
                "Step 3: Ask a simple question.",
                "For example: How are you? Or: What class is this?",
                "Step 4: Listen to their answer."
            ]
        },
        "ask for help": {
            "question": "How do I ask my teacher for help?",
            "steps": [
                "Step 1: Raise your hand or go near the teacher.",
                "Step 2: Say excuse me.",
                "Step 3: Say what you need help with.",
                "Step 4: Say thank you after they help."
            ]
        },
        "respond to someone": {
            "question": "What should I say when someone talks to me?",
            "steps": [
                "Step 1: Look at the person.",
                "Step 2: Listen to what they say.",
                "Step 3: Answer with short words if needed.",
                "You can say: Yes. No. Okay.",
                "It is okay to pause before answering."
            ]
        },
        "say your name": {
            "question": "How do I tell my name?",
            "steps": [
                "Step 1: Look at the person.",
                "Step 2: Say: My name is, then say your name.",
                "Step 3: You can stop after that."
            ]
        },
        "end conversation": {
            "question": "How do I stop talking politely?",
            "steps": [
                "Step 1: Say: I have to go now.",
                "Step 2: Say: Bye.",
                "Step 3: Walk away calmly."
            ]
        },
        "talk to new person": {
            "question": "What do I say to someone new?",
            "steps": [
                "Step 1: Say hi.",
                "Step 2: Say your name.",
                "Step 3: Ask one simple question.",
                "For example: What is your name? Or: Which class are you in?"
            ]
        },
        "don't know what to say": {
            "question": "What if I don't know what to say?",
            "steps": [
                "It is okay to be quiet.",
                "You can say: I don't know.",
                "Or: Can you repeat?",
                "You can take your time."
            ]
        },
        "respond to greeting": {
            "question": "What should I say if someone says hi?",
            "steps": [
                "Step 1: Look at the person.",
                "Step 2: Say hi or hello.",
                "Step 3: You can stop there."
            ]
        },
        "practice mini conversation": {
            "question": "Can we practice a short conversation?",
            "steps": [
                "Let's practice together.",
                "I will guide you step by step."
            ],
            "interactive": True
        }
    }
    
    stats = emotion_context["social_practice_stats"]
    
    while True:
        empathetic_speak(engine, "What would you like to learn? Say the number or topic.")
        time.sleep(0.3)
        empathetic_speak(engine, "1. Greet classmate. 2. Start conversation. 3. Ask for help. 4. Respond to someone. 5. Say your name.")
        time.sleep(0.3)
        empathetic_speak(engine, "6. End conversation. 7. Talk to new person. 8. Don't know what to say. 9. Respond to greeting. 10. Practice mini conversation.")
        time.sleep(0.3)
        empathetic_speak(engine, "Or say: exit to finish.")
        
        print("[Waiting for your choice...]")
        choice = listen(timeout=20)
        
        if not choice:
            empathetic_speak(engine, "I didn't hear you. That's okay. Try again or say exit.")
            continue
        
        if "exit" in choice or "stop" in choice or "quit" in choice:
            empathetic_speak(engine, "Practice mode complete. Good work.")
            break
        
        # Map choice to scenario
        selected_scenario = None
        
        if "1" in choice or "greet" in choice:
            selected_scenario = "greet classmate"
        elif "2" in choice or "start" in choice:
            selected_scenario = "start conversation"
        elif "3" in choice or "help" in choice:
            selected_scenario = "ask for help"
        elif "4" in choice or "respond to someone" in choice:
            selected_scenario = "respond to someone"
        elif "5" in choice or "name" in choice:
            selected_scenario = "say your name"
        elif "6" in choice or "end" in choice:
            selected_scenario = "end conversation"
        elif "7" in choice or "new person" in choice:
            selected_scenario = "talk to new person"
        elif "8" in choice or "don't know" in choice:
            selected_scenario = "don't know what to say"
        elif "9" in choice or "respond to greeting" in choice or "someone says hi" in choice:
            selected_scenario = "respond to greeting"
        elif "10" in choice or "mini" in choice or "practice conversation" in choice:
            selected_scenario = "practice mini conversation"
        
        if not selected_scenario:
            empathetic_speak(engine, "I didn't understand. Please say a number from 1 to 10, or say the topic name.")
            continue
        
        # Teach the selected scenario
        scenario = practice_scenarios[selected_scenario]
        empathetic_speak(engine, scenario["question"])
        time.sleep(0.5)
        
        if scenario.get("interactive"):
            # Interactive mini conversation practice
            empathetic_speak(engine, "Let's practice together. I will tell you what to say.")
            time.sleep(0.5)
            
            empathetic_speak(engine, "Say: Hi.")
            user_response = listen(timeout=10)
            if user_response:
                stats["responses"] += 1
                empathetic_speak(engine, "Good. Now ask: How are you?")
                user_response = listen(timeout=10)
                if user_response:
                    stats["responses"] += 1
                    empathetic_speak(engine, "Nice job. The conversation can end now. Say: I have to go. Bye.")
                    user_response = listen(timeout=10)
                    if user_response:
                        stats["responses"] += 1
                        empathetic_speak(engine, "Excellent. You practiced a complete conversation.")
        else:
            # Teach steps one by one
            for step in scenario["steps"]:
                empathetic_speak(engine, step)
                time.sleep(0.8)
            
            time.sleep(0.5)
            empathetic_speak(engine, "Do you understand? Say yes, no, or repeat.")
            response = listen(timeout=10)
            
            if response:
                stats["responses"] += 1
                if "repeat" in response or "again" in response:
                    for step in scenario["steps"]:
                        empathetic_speak(engine, step)
                        time.sleep(0.8)
                elif "yes" in response or "okay" in response or "understand" in response:
                    empathetic_speak(engine, "Good. You learned this skill.")
                else:
                    empathetic_speak(engine, "Okay. You can ask about this again later.")
        
        time.sleep(0.5)
        empathetic_speak(engine, "Would you like to learn another skill? Say yes or no.")
        continue_choice = listen(timeout=10)
        
        if continue_choice and ("no" in continue_choice or "exit" in continue_choice):
            empathetic_speak(engine, "Practice mode complete. Good work.")
            break
    
    # Summary
    empathetic_speak(engine, f"You practiced {stats['responses']} times today. Well done.")

def guide_routine(routine_name):
    """
    DAILY ROUTINE GUIDANCE
    
    Uses existing reminder system to guide through daily tasks step-by-step.
    Helps with independent living skills.
    """
    if routine_name not in DAILY_ROUTINES:
        empathetic_speak(engine, f"I don't have a routine called {routine_name}. Available routines: morning, hygiene, study, bedtime.")
        return
    
    steps = DAILY_ROUTINES[routine_name]
    empathetic_speak(engine, f"Starting {routine_name} routine. There are {len(steps)} steps. I will guide you through each one.")
    
    for i, step in enumerate(steps, 1):
        empathetic_speak(engine, f"Step {i} of {len(steps)}: {step}")
        empathetic_speak(engine, "Say done when you finish this step, or say repeat to hear it again.")
        
        waiting = True
        while waiting:
            response = listen(timeout=30)
            
            if not response:
                empathetic_speak(engine, "I'm still waiting. Say done when ready, or say help if you need support.")
                continue
            
            if "done" in response or "finished" in response or "complete" in response:
                empathetic_speak(engine, "Good. Moving to the next step.")
                emotion_context["routine_completion"][f"{routine_name}_{i}"] = datetime.now().strftime("%H:%M")
                waiting = False
            elif "repeat" in response or "again" in response:
                empathetic_speak(engine, f"Step {i}: {step}")
            elif "help" in response:
                empathetic_speak(engine, f"This step is: {step}. Take your time. Say done when you finish.")
            elif "skip" in response:
                empathetic_speak(engine, "Skipping this step.")
                waiting = False
            elif "exit" in response or "stop" in response:
                empathetic_speak(engine, "Stopping routine guidance.")
                return
    
    empathetic_speak(engine, f"{routine_name.capitalize()} routine complete. You finished all {len(steps)} steps. Well done.")

def generate_caregiver_summary():
    """
    PRIVACY-RESPECTING CAREGIVER SUMMARY
    
    Generates a summary for caregivers/guardians that includes:
    - Interaction duration and frequency
    - Routine completion status
    - General activity trends (NO raw emotion labels)
    - Practice session stats
    - Facial emotion patterns (if available)
    
    Does NOT include:
    - Specific conversation content
    - Detailed emotion labels
    - Any clinical interpretations
    """
    summary = {
        "date": datetime.now().strftime("%Y-%m-%d"),
        "total_interactions": len(emotion_context["interaction_log"]),
        "topics_discussed": list(set(log["topic"] for log in emotion_context["interaction_log"])),
        "routines_completed": emotion_context["routine_completion"],
        "social_practice": emotion_context["social_practice_stats"],
        "system_note": "This is a support tool summary only. Not a clinical assessment."
    }
    
    # Add facial emotion data if available
    if FACIAL_DETECTION_AVAILABLE:
        facial_report = facial_detector.generate_caregiver_report()
        if facial_report:
            summary["facial_emotion_patterns"] = facial_report
    
    # Save to file
    filename = f"caregiver_summary_{summary['date']}.json"
    with open(filename, 'w') as f:
        json.dump(summary, f, indent=2)
    
    return summary

def meeting_mode(engine):
    empathetic_speak(engine, "Entering meeting mode. I'll be quiet but ready to assist")
    meeting_notes = []
    note_file = f"meeting_notes_{datetime.now().strftime('%Y%m%d_%H%M')}.txt"

    def record_note():
        nonlocal meeting_notes
        empathetic_speak(engine, "What should I record?")
        note = listen(timeout=15)
        if note:
            timestamp = datetime.now().strftime("%H:%M")
            meeting_notes.append(f"[{timestamp}] {note}")
            empathetic_speak(engine, "Note recorded")

    def save_notes():
        with open(note_file, 'w') as f:
            f.write("\n".join(meeting_notes))
        empathetic_speak(engine, f"Meeting notes saved to {note_file}")

    def end_meeting():
        save_notes()
        empathetic_speak(engine, "Meeting mode ended. Notes saved")
        return True

    # Meeting mode command loop
    while True:
        command = listen()
        if not command:
            continue

        update_emotion_context(command, last_audio_features)

        if "record" in command:
            record_note()
        elif "read notes" in command:
            if meeting_notes:
                empathetic_speak(engine, "Meeting notes:")
                for note in meeting_notes[-3:]:
                    empathetic_speak(engine, note)
            else:
                empathetic_speak(engine, "No notes recorded yet")
        elif "end meeting" in command:
            if end_meeting():
                break
        elif "exit" in command:
            if meeting_notes:
                save_notes()
            empathetic_speak(engine, "Exiting meeting mode")
            break

def run_script(path, name):
    try:
        if path.endswith('.py'):
            subprocess.Popen(["python", path])
        elif path.endswith('.bat') or path.endswith('.cmd'):
            subprocess.Popen([path], shell=True)
        else:
            os.startfile(path)
        empathetic_speak(engine, f"Launching {name}")
    except Exception as e:
        empathetic_speak(engine, f"Couldn't launch {name}", "alert")
        print(f"WARNING: Script error: {e}")

def dynamic_email_sender():
    empathetic_speak(engine, "Subject?")
    subject = listen().capitalize()
    empathetic_speak(engine, "Message?")
    message = listen().capitalize()
    empathetic_speak(engine, "How many times?")
    count = listen().split()[0]

    if not count.isdigit():
        count = 1
    else:
        count = min(int(count), CONFIG["settings"]["max_emails"])

    path = CONFIG["system_paths"]["email_script"]
    with open(path, "w") as f:
        f.write(f"""
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import time
import os

SENDER_EMAIL = os.getenv('EMAIL_SENDER')
SENDER_PASSWORD = os.getenv('EMAIL_PASSWORD')
RECEIVER_EMAIL = "aakshayguptha@gmail.com"
subject_base = "{subject}"
body = \"\"\"{message}\"\"\"

server = smtplib.SMTP("smtp.gmail.com", 587)
server.starttls()
server.login(SENDER_EMAIL, SENDER_PASSWORD)

for i in range(1, {count}+1):
    msg = MIMEMultipart()
    msg["From"] = SENDER_EMAIL
    msg["To"] = RECEIVER_EMAIL
    msg["Subject"] = f"{{subject_base}} #{{i}}"
    msg.attach(MIMEText(body, "plain"))
    server.send_message(msg)
    print(f"Sent email #{{i}}")
    time.sleep(2)

server.quit()
print("All emails sent.")
        """)
    empathetic_speak(engine, "Email script ready")
    run_script(path, "Email Sender")

def dynamic_whatsapp_sender(command=None):
    if not command:
        empathetic_speak(engine, "Who should I message?")
        command = listen().lower()

    matched_contact = None
    name_cmd = None

    for key in CONFIG["contacts"]:
        if key in command:
            matched_contact = CONFIG["contacts"][key]
            name_cmd = key
            break

    if not matched_contact:
        empathetic_speak(engine, "Contact not recognized. Available contacts: " + ", ".join(CONFIG["contacts"].keys()))
        return

    empathetic_speak(engine, f"Message for {name_cmd}?")
    message = listen()
    if not message or len(message.strip()) < 2:
        empathetic_speak(engine, "Message not recognized")
        return

    path = CONFIG["system_paths"]["whatsapp_script"]
    with open(path, "w") as f:
        f.write(f'''
import pywhatkit as pwk
import pyautogui
import time

pwk.sendwhatmsg_instantly("{matched_contact}", "{message}")
time.sleep(15)
pyautogui.press('enter')
print("Message sent!")
        ''')
    empathetic_speak(engine, f"Message to {name_cmd} scheduled")
    run_script(path, "WhatsApp Sender")

def manage_contacts():
    empathetic_speak(engine, "Contact manager. Say 'add contact', 'remove contact', or 'list contacts'")
    command = listen()

    if "add" in command:
        empathetic_speak(engine, "Contact name?")
        name = listen()
        empathetic_speak(engine, "Phone number?")
        number = listen()

        if name and number:
            CONFIG["contacts"][name.lower()] = number
            empathetic_speak(engine, f"Added {name} to contacts")
        else:
            empathetic_speak(engine, "Invalid contact information")

    elif "remove" in command:
        empathetic_speak(engine, "Which contact to remove?")
        name = listen()
        if name in CONFIG["contacts"]:
            del CONFIG["contacts"][name]
            empathetic_speak(engine, f"Removed {name} from contacts")
        else:
            empathetic_speak(engine, "Contact not found")

    elif "list" in command:
        if CONFIG["contacts"]:
            empathetic_speak(engine, "Saved contacts: " + ", ".join(CONFIG["contacts"].keys()))
        else:
            empathetic_speak(engine, "No contacts saved")

    else:
        empathetic_speak(engine, "Contact manager closed")

def get_time():
    now = datetime.now()
    current_time = now.strftime("%I:%M %p")
    empathetic_speak(engine, f"The current time is {current_time}")

def get_date():
    today = datetime.now()
    current_date = today.strftime("%A, %B %d, %Y")
    empathetic_speak(engine, f"Today is {current_date}")

def take_screenshot(annotate=False):
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"screenshot_{timestamp}.png"
    img = pyautogui.screenshot()

    if annotate:
        from PIL import ImageDraw, ImageFont
        draw = ImageDraw.Draw(img)
        try:
            font = ImageFont.truetype("arial.ttf", 24)
        except:
            font = ImageFont.load_default()
        timestamp_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        draw.text((10, 10), timestamp_str, fill="red", font=font)

    img.save(filename)
    empathetic_speak(engine, f"Screenshot saved as {filename}")

def edit_image():
    try:
        img = Image.open("screenshot.png")
        img = img.filter(ImageFilter.SMOOTH)
        enhancer = ImageEnhance.Contrast(img)
        img = enhancer.enhance(1.5)
        enhancer = ImageEnhance.Sharpness(img)
        img = enhancer.enhance(1.2)

        face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        np_img = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
        gray = cv2.cvtColor(np_img, cv2.COLOR_BGR2GRAY)
        faces = face_cascade.detectMultiScale(gray, 1.1, 4)

        if len(faces) > 0:
            empathetic_speak(engine, f"Detected {len(faces)} faces. Blurring for privacy.")
            for (x, y, w, h) in faces:
                face = img.crop((x, y, x + w, y + h))
                blurred_face = face.filter(ImageFilter.GaussianBlur(radius=8))
                img.paste(blurred_face, (x, y, x + w, y + h))

        img.save("screenshot_edited.png")
        empathetic_speak(engine, "Image processed and enhanced.")
    except Exception as e:
        empathetic_speak(engine, f"Image processing error: {str(e)}", "alert")

def system_report():
    cpu_usage = psutil.cpu_percent()
    cpu_freq = psutil.cpu_freq().current / 1000

    mem = psutil.virtual_memory()
    mem_total = mem.total // (1024 ** 3)
    mem_used = mem.used // (1024 ** 3)
    mem_percent = mem.percent

    disks = []
    for part in psutil.disk_partitions():
        if 'fixed' in part.opts:
            usage = psutil.disk_usage(part.mountpoint)
            disks.append(f"{part.device}: {usage.percent}% used")

    try:
        battery = psutil.sensors_battery()
        power_status = "Plugged in" if battery.power_plugged else f"{battery.percent}% remaining"
    except:
        power_status = "Unknown"

    report = (
        f"System status: CPU at {cpu_usage}% ({cpu_freq:.1f}GHz), "
        f"Memory: {mem_used}GB of {mem_total}GB used ({mem_percent}%), "
        f"Power: {power_status}. Disk status: {', '.join(disks)}"
    )
    empathetic_speak(engine, report)

def network_info():
    try:
        hostname = socket.gethostname()
        local_ip = socket.gethostbyname(hostname)
        public_ip = requests.get('https://api.ipify.org').text
        interfaces = psutil.net_if_addrs()

        net_info = (
            f"Network: Hostname {hostname}, Local IP {local_ip}, "
            f"Public IP {public_ip}. Interfaces: {len(interfaces)} active"
        )
        empathetic_speak(engine, net_info)
    except Exception as e:
        empathetic_speak(engine, f"Network error: {str(e)}", "alert")

def extract_audio_features(audio_file):
    """Extract comprehensive audio features for emotion detection"""
    try:
        # Load audio file
        y, sr = librosa.load(audio_file, sr=16000)
        
        # 1. Extract pitch (fundamental frequency)
        pitches, magnitudes = librosa.piptrack(y=y, sr=sr)
        pitch_values = []
        for t in range(pitches.shape[1]):
            index = magnitudes[:, t].argmax()
            pitch = pitches[index, t]
            if pitch > 0:
                pitch_values.append(pitch)
        
        avg_pitch = np.mean(pitch_values) if pitch_values else 150
        pitch_variation = np.std(pitch_values) if len(pitch_values) > 1 else 0
        
        # 2. Extract energy (RMS)
        rms = librosa.feature.rms(y=y)[0]
        avg_energy = np.mean(rms)
        energy_variation = np.std(rms)  # High variation = excitement/anger
        
        # Normalize energy to 0-1 scale
        normalized_energy = min(avg_energy * 10, 1.0)
        normalized_energy_var = min(energy_variation * 20, 1.0)
        
        # 3. Calculate speaking rate (zero crossing rate)
        zcr = librosa.feature.zero_crossing_rate(y)[0]
        speaking_rate = np.mean(zcr) * 100
        
        # 4. Tempo and rhythm analysis
        onset_env = librosa.onset.onset_strength(y=y, sr=sr)
        tempo = librosa.beat.tempo(onset_envelope=onset_env, sr=sr)[0]
        
        # 5. Pause detection (silence ratio)
        silence_threshold = 0.01
        silent_frames = np.sum(rms < silence_threshold)
        total_frames = len(rms)
        pause_ratio = silent_frames / total_frames if total_frames > 0 else 0
        
        # 6. MFCC (voice texture/quality) - emotional signature
        mfccs = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
        mfcc_mean = np.mean(mfccs, axis=1)
        mfcc_std = np.std(mfccs, axis=1)
        
        # Emotional indicators from MFCCs
        voice_brightness = float(np.mean(mfcc_mean[1:4]))  # High = happy/excited
        voice_roughness = float(np.mean(mfcc_std[1:4]))    # High = stress/anger
        
        # 7. Spectral features (voice quality)
        spectral_centroid = librosa.feature.spectral_centroid(y=y, sr=sr)[0]
        brightness = np.mean(spectral_centroid) / 1000  # Normalize
        
        # 8. Voice tremor detection (nervousness/anxiety)
        pitch_tremor = pitch_variation / avg_pitch if avg_pitch > 0 else 0
        
        return {
            'pitch': avg_pitch,
            'pitch_variation': pitch_variation,
            'energy': normalized_energy,
            'energy_variation': normalized_energy_var,
            'speaking_rate': speaking_rate,
            'tempo': tempo,
            'pause_ratio': pause_ratio,
            'voice_brightness': voice_brightness,
            'voice_roughness': voice_roughness,
            'spectral_brightness': brightness,
            'tremor': pitch_tremor
        }
    except Exception as e:
        print(f"Audio feature extraction error: {e}")
        return None

def listen(timeout=8):
    """Listen for voice input and extract audio features for emotion detection"""
    global last_audio_features
    temp_filename = None
    try:
        # Try using PyAudio-based SpeechRecognition first
        try:
            r = sr.Recognizer()
            with sr.Microphone() as source:
                print("Calibrating microphone...")
                r.adjust_for_ambient_noise(source, duration=1)
                print("Listening...")
                audio = r.listen(source, timeout=timeout, phrase_time_limit=12)
                
                # Save audio to temp file for feature extraction
                temp_filename = tempfile.mktemp(suffix='.wav')
                with open(temp_filename, "wb") as f:
                    f.write(audio.get_wav_data())
                
                command = r.recognize_google(audio)
                print("You said:", command)
                
                # Extract audio features
                audio_features = extract_audio_features(temp_filename)
                if audio_features:
                    print(f"🎵 Voice - Pitch: {audio_features['pitch']:.1f}Hz (±{audio_features['pitch_variation']:.1f}), Energy: {audio_features['energy']:.2f}, Tempo: {audio_features['tempo']:.0f}bpm")
                    print(f"🎭 Tone - Brightness: {audio_features['voice_brightness']:.1f}, Roughness: {audio_features['voice_roughness']:.1f}, Tremor: {audio_features['tremor']:.2f}")
                
                # Store features in global variable for emotion detection
                last_audio_features = audio_features
                
                return command.lower()
                
        except (AttributeError, OSError):
            # PyAudio not available - use sounddevice alternative
            print("\n🎤 Using sounddevice for audio recording...")
            print("Listening...")
            
            # Record audio using sounddevice
            sample_rate = 16000
            duration = 5  # seconds
            recording = sd.rec(int(duration * sample_rate), 
                             samplerate=sample_rate, 
                             channels=1, 
                             dtype='int16')
            sd.wait()
            
            # Save to temporary WAV file
            temp_filename = tempfile.mktemp(suffix='.wav')
            sf.write(temp_filename, recording, sample_rate)
            
            # Extract audio features
            audio_features = extract_audio_features(temp_filename)
            if audio_features:
                print(f"🎵 Voice - Pitch: {audio_features['pitch']:.1f}Hz (±{audio_features['pitch_variation']:.1f}), Energy: {audio_features['energy']:.2f}, Tempo: {audio_features['tempo']:.0f}bpm")
                print(f"🎭 Tone - Brightness: {audio_features['voice_brightness']:.1f}, Roughness: {audio_features['voice_roughness']:.1f}, Tremor: {audio_features['tremor']:.2f}")
            
            # Use speech recognition on the file
            r = sr.Recognizer()
            try:
                with sr.AudioFile(temp_filename) as source:
                    audio = r.record(source)
                # File is closed now, safe to process
                try:
                    command = r.recognize_google(audio)
                    print("You said:", command)
                    
                    # Store features in global variable
                    last_audio_features = audio_features
                    
                    return command.lower()
                except sr.UnknownValueError:
                    return ""
                except Exception as e:
                    print(f"Recognition error: {e}")
                    return ""
            finally:
                pass  # Don't delete yet, will clean up below
                    
    except sr.WaitTimeoutError:
        return ""
    except sr.UnknownValueError:
        return ""
    except Exception as e:
        print(f"WARNING: Listening error: {e}")
        return ""
    finally:
        # Clean up temp file
        if temp_filename:
            try:
                time.sleep(0.2)
                if os.path.exists(temp_filename):
                    os.unlink(temp_filename)
            except:
                pass

# ====================== MAIN LOOP ======================
def main():
    # Initialize communication state system
    emotion_context["current_state"] = "calm"
    
    # Ethical disclaimer and autism-friendly greeting
    # Auto-start facial emotion monitoring in background
    face_process = None
    # Start face.py in background for continuous facial emotion monitoring
    try:
        # Use Python 3.11 (required for TensorFlow)
        face_process = subprocess.Popen(
            ["py", "-3.11", "face.py"],
            creationflags=subprocess.CREATE_NEW_CONSOLE if platform.system() == "Windows" else 0
        )
        print("✅ Facial emotion monitoring started in separate window (face.py)")
        print("   A webcam window will open showing real-time emotion detection")
    except Exception as e:
        print(f"⚠️ Could not start facial emotion monitoring: {e}")
        print("   Make sure Python 3.11 is installed: py -3.11 --version")
        print("   Continuing with voice-based emotion detection only")
    
    if CONFIG["autism_support"]["enabled"]:
        empathetic_speak(engine, "Hello. I am your support assistant. I am here to help you communicate, practice conversations, and manage daily tasks.")
        time.sleep(0.5)
        if face_process and face_process.poll() is None:
            empathetic_speak(engine, "Facial emotion monitoring is now active in a separate window.")
            time.sleep(0.5)
        empathetic_speak(engine, "How can I help you today? You can say: practice conversation, start routine, set reminder, or ask a question.")
    else:
        empathetic_speak(engine, "J.A.R.V.I.S. online. Communication support system activated. How can I assist you today?", "alert")

    # Start background scheduler thread
    def schedule_runner():
        while True:
            schedule.run_pending()
            time.sleep(1)

    scheduler_thread = threading.Thread(target=schedule_runner, daemon=True)
    scheduler_thread.start()

    while True:
        command = listen()
        if not command:
            continue

        # Update communication state BEFORE processing command (with audio features)
        detected_state = update_emotion_context(command, last_audio_features)
        if CONFIG["autism_support"]["enabled"]:
            print(f"ℹ️  Communication signal detected: {detected_state} (internal, not shown to user)")
        else:
            print(f"😊 Detected mood: {detected_state}")
        
        # Generate empathetic response if applicable
        empathetic_response = generate_empathetic_response(command)
        if empathetic_response:
            empathetic_speak(engine, empathetic_response)
            continue

        # Help command
        if "help" in command or "what can you do" in command or "commands" in command:
            help_text = (
                "I can help you with many tasks. "
                "Autism support: say 'practice conversation' or 'start routine morning'. "
                "Facial detection: say 'start facial detection' or 'show facial emotion'. "
                "Time and reminders: say 'what time is it' or 'remind me in 5 minutes'. "
                "Information: say 'wikipedia' followed by a topic, or 'tell me a joke'. "
                "Settings: say 'speak slower', 'quieter', 'explain what you're doing'. "
                "System: say 'system report' or 'generate summary'. "
                "Say 'exit' to quit."
            )
            empathetic_speak(engine, help_text)
            continue

        # System commands
        if "exit" in command or "quit" in command or "stop" in command:
            # Stop facial emotion monitoring process
            if 'face_process' in locals() and face_process and face_process.poll() is None:
                try:
                    face_process.terminate()
                    face_process.wait(timeout=2)
                    print("✅ Facial emotion monitoring stopped")
                except:
                    face_process.kill()
            
            # Generate caregiver summary if enabled
            if CONFIG["autism_support"]["caregiver_summary"]:
                summary = generate_caregiver_summary()
                empathetic_speak(engine, f"Daily summary saved. You had {summary['total_interactions']} interactions today.")
            empathetic_speak(engine, "Shutting down. Goodbye!")
            break

        elif "shutdown" in command:
            run_script(CONFIG["system_paths"]["shutdown_script"], "Shutdown")
        
        # ========== AUTISM SUPPORT FEATURES ==========
        
        # Social practice mode
        elif "practice conversation" in command or "practice talking" in command or "social practice" in command:
            if CONFIG["autism_support"]["enabled"]:
                social_practice_mode()
            else:
                empathetic_speak(engine, "Conversation practice mode is not enabled. Would you like to enable autism support features?")
        
        # Daily routine guidance
        elif "start routine" in command or "guide routine" in command or "help with routine" in command:
            if CONFIG["autism_support"]["enabled"]:
                if "morning" in command:
                    guide_routine("morning")
                elif "hygiene" in command:
                    guide_routine("hygiene")
                elif "study" in command:
                    guide_routine("study")
                elif "bedtime" in command or "sleep" in command:
                    guide_routine("bedtime")
                else:
                    empathetic_speak(engine, "Which routine? Say: morning, hygiene, study, or bedtime.")
                    routine_choice = listen()
                    if routine_choice:
                        for routine in ["morning", "hygiene", "study", "bedtime"]:
                            if routine in routine_choice:
                                guide_routine(routine)
                                break
            else:
                empathetic_speak(engine, "Routine guidance is not enabled.")
        
        # Sensory preferences
        elif "speak slower" in command or "slow down" in command:
            CONFIG["autism_support"]["slow_speech_rate"] = max(120, CONFIG["autism_support"]["slow_speech_rate"] - 10)
            empathetic_speak(engine, "Speaking slower now.")
        
        elif "speak faster" in command or "speed up" in command:
            CONFIG["autism_support"]["slow_speech_rate"] = min(160, CONFIG["autism_support"]["slow_speech_rate"] + 10)
            empathetic_speak(engine, "Speaking faster now.")
        
        elif "quieter" in command or "lower volume" in command:
            CONFIG["autism_support"]["reduced_volume"] = max(0.3, CONFIG["autism_support"]["reduced_volume"] - 0.1)
            empathetic_speak(engine, "Volume reduced.")
        
        elif "louder" in command or "increase volume" in command:
            CONFIG["autism_support"]["reduced_volume"] = min(1.0, CONFIG["autism_support"]["reduced_volume"] + 0.1)
            empathetic_speak(engine, "Volume increased.")
        
        # Direct communication skill questions (can be asked anytime)
        elif "greet" in command and ("classmate" in command or "someone" in command or "friend" in command or "person" in command):
            empathetic_speak(engine, "How do I greet my classmate? Here are the steps.")
            time.sleep(0.3)
            empathetic_speak(engine, "Step 1: Look at the person.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 2: Smile a little. This is optional.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 3: Say hi or hello.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 4: Wait for their reply.")
        
        elif ("how do i" in command or "how to" in command) and ("start" in command or "begin" in command) and ("talk" in command or "conversation" in command):
            empathetic_speak(engine, "How do I start talking to someone? Here are the steps.")
            time.sleep(0.3)
            empathetic_speak(engine, "Step 1: Stand near the person.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 2: Say hi.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 3: Ask a simple question. For example: How are you? Or: What class is this?")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 4: Listen to their answer.")
        
        elif ("how do i" in command or "how to" in command) and "ask" in command and ("help" in command or "teacher" in command):
            empathetic_speak(engine, "How do I ask my teacher for help? Here are the steps.")
            time.sleep(0.3)
            empathetic_speak(engine, "Step 1: Raise your hand or go near the teacher.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 2: Say excuse me.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 3: Say what you need help with.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 4: Say thank you after they help.")
        
        elif ("how do i" in command or "what should i" in command) and "respond" in command and ("someone" in command or "talks to me" in command):
            empathetic_speak(engine, "What should I say when someone talks to me? Here are the steps.")
            time.sleep(0.3)
            empathetic_speak(engine, "Step 1: Look at the person.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 2: Listen to what they say.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 3: Answer with short words if needed. You can say: Yes. No. Okay.")
            time.sleep(0.5)
            empathetic_speak(engine, "It is okay to pause before answering.")
        
        elif ("how do i" in command or "how to" in command) and ("tell" in command or "say" in command) and "name" in command:
            empathetic_speak(engine, "How do I tell my name? Here are the steps.")
            time.sleep(0.3)
            empathetic_speak(engine, "Step 1: Look at the person.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 2: Say: My name is, then say your name.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 3: You can stop after that.")
        
        elif ("how do i" in command or "how to" in command) and "end" in command and ("conversation" in command or "talking" in command):
            empathetic_speak(engine, "How do I stop talking politely? Here are the steps.")
            time.sleep(0.3)
            empathetic_speak(engine, "Step 1: Say: I have to go now.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 2: Say: Bye.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 3: Walk away calmly.")
        
        elif ("how do i" in command or "how to" in command) and "talk" in command and ("new person" in command or "someone new" in command):
            empathetic_speak(engine, "What do I say to someone new? Here are the steps.")
            time.sleep(0.3)
            empathetic_speak(engine, "Step 1: Say hi.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 2: Say your name.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 3: Ask one simple question. For example: What is your name? Or: Which class are you in?")
        
        elif "don't know what to say" in command or "nothing to say" in command or ("what if" in command and "don't know" in command):
            empathetic_speak(engine, "What if I don't know what to say? Here is what you can do.")
            time.sleep(0.3)
            empathetic_speak(engine, "It is okay to be quiet.")
            time.sleep(0.5)
            empathetic_speak(engine, "You can say: I don't know. Or: Can you repeat?")
            time.sleep(0.5)
            empathetic_speak(engine, "You can take your time.")
        
        elif ("someone says hi" in command or "someone greets" in command) or (("what should i" in command or "how do i" in command) and "respond" in command and "greeting" in command):
            empathetic_speak(engine, "What should I say if someone says hi? Here are the steps.")
            time.sleep(0.3)
            empathetic_speak(engine, "Step 1: Look at the person.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 2: Say hi or hello.")
            time.sleep(0.5)
            empathetic_speak(engine, "Step 3: You can stop there.")
        
        # Facial emotion detection controls
        elif "start facial detection" in command or "enable facial detection" in command:
            if FACIAL_DETECTION_AVAILABLE:
                if facial_detector.start():
                    empathetic_speak(engine, "Facial emotion detection started. I can now see your facial expressions.")
                else:
                    empathetic_speak(engine, "Facial detection is already running.")
            else:
                empathetic_speak(engine, "Facial detection is not available. The model may not be loaded.")
        
        elif "stop facial detection" in command or "disable facial detection" in command:
            if FACIAL_DETECTION_AVAILABLE:
                facial_detector.stop()
                empathetic_speak(engine, "Facial emotion detection stopped.")
            else:
                empathetic_speak(engine, "Facial detection is not available.")
        
        elif "show facial emotion" in command or "what is my expression" in command or "how do i look" in command:
            if FACIAL_DETECTION_AVAILABLE:
                current = facial_detector.get_current_emotion()
                if current:
                    empathetic_speak(engine, f"Your facial expression shows: {current['emotion']}, with {current['confidence']:.0f} percent confidence.")
                else:
                    empathetic_speak(engine, "I'm not detecting any facial expressions right now. Make sure facial detection is started and you're facing the camera.")
            else:
                empathetic_speak(engine, "Facial detection is not available.")
        
        elif "facial emotion insights" in command or "emotion analysis" in command:
            if FACIAL_DETECTION_AVAILABLE:
                insights = facial_detector.get_autism_support_insights()
                if insights and insights["suggestions"]:
                    empathetic_speak(engine, "Based on your facial expressions: " + " ".join(insights["suggestions"]))
                else:
                    empathetic_speak(engine, "I don't have enough facial data yet. Keep facing the camera for a few moments.")
            else:
                empathetic_speak(engine, "Facial detection is not available.")
        
        # Explain what the system is doing
        elif "explain" in command or "what are you doing" in command:
            empathetic_speak(engine, "I listen to your words and voice to understand how to help you better. I use patterns in your speech to adjust how I respond. This is not diagnosis. You can ask me to stop analyzing your voice at any time.")
        
        elif "stop analyzing" in command or "disable emotion" in command:
            CONFIG["autism_support"]["emotion_feedback_optional"] = False
            empathetic_speak(engine, "I will stop analyzing your communication patterns. I will only respond to your direct requests.")
        
        elif "enable analysis" in command or "enable emotion" in command:
            CONFIG["autism_support"]["emotion_feedback_optional"] = True
            empathetic_speak(engine, "Communication pattern analysis enabled. I will offer suggestions based on how you sound.")
        
        # Caregiver summary
        elif "generate summary" in command or "daily summary" in command or "caregiver report" in command:
            if CONFIG["autism_support"]["caregiver_summary"]:
                summary = generate_caregiver_summary()
                empathetic_speak(engine, f"Summary created. You had {summary['total_interactions']} interactions today. File saved.")
            else:
                empathetic_speak(engine, "Caregiver summaries are not enabled.")
        
        # ========== ORIGINAL COMMANDS ==========
            
        # Communication state commands (reframed from emotion)
        elif "how are you" in command:
            empathetic_speak(engine, "I'm functioning well. How can I support you today?")
            
        elif "current mood" in command or "how am i doing" in command or "my state" in command:
            # Provide supportive feedback, not clinical labels
            state = emotion_context["current_state"]
            style = emotion_context["response_styles"].get(state, {})
            
            if CONFIG["autism_support"]["emotion_feedback_optional"]:
                # Offer coaching suggestion instead of label
                coaching = style.get("coaching", "You're doing fine.")
                empathetic_speak(engine, coaching)
                empathetic_speak(engine, "Would you like me to explain what I noticed in your voice?")
                
                explain = listen(timeout=8)
                if explain and "yes" in explain:
                    empathetic_speak(engine, "I noticed patterns in your voice pitch, energy, and speed. This helps me understand how to communicate better with you. It is not a diagnosis.")
            else:
                empathetic_speak(engine, "Communication pattern analysis is currently disabled.")
            
        # Media & Content Commands
        elif "youtube" in command and "play" in command:
            play_youtube_video(command)
            
        elif "play" in command and ("song" in command or "music" in command):
            play_music(command)
            
        elif "play" in command:
            # Generic play command - try to determine if it's music or video
            if any(word in command for word in ["song", "music", "artist", "band"]):
                play_music(command)
            else:
                play_youtube_video(command)

        # Media & Capture
        elif "screenshot" in command:
            take_screenshot("annotate" in command)
        elif "edit image" in command:
            edit_image()
        elif "clipboard" in command:
            if "history" in command:
                show_clipboard_history()
            else:
                read_clipboard()

        # Communication
        elif "whatsapp" in command:
            dynamic_whatsapp_sender(command)
        elif "email" in command:
            dynamic_email_sender()

        # Productivity
        elif "time" in command:
            get_time()
        elif "date" in command:
            get_date()
        elif "remind me" in command:
            match = re.search(r"remind me in (\d+) minutes to (.+)", command)
            if match:
                minutes, message = match.groups()
                create_reminder(minutes, message)
            else:
                empathetic_speak(engine, "Please say: 'remind me in 10 minutes to take a break'")
        elif "list reminders" in command:
            list_reminders()

        # AI & Knowledge
        elif "wikipedia" in command:
            query = command.replace("wikipedia", "").strip()
            if query:
                summary = get_wikipedia_summary(query)
                empathetic_speak(engine, summary)
        
        # Smart Wikipedia search - works with questions like "what is", "who is", "tell me about"
        elif any(phrase in command for phrase in ["what is", "who is", "tell me about", "explain", "search for"]):
            # Extract the topic
            query = command
            for phrase in ["what is", "who is", "tell me about", "explain", "search for"]:
                query = query.replace(phrase, "").strip()
            
            # Remove question words
            query = query.replace("?", "").strip()
            
            if query and len(query) > 2:
                print(f"🔍 Searching Wikipedia for: {query}")
                summary = get_wikipedia_summary(query)
                empathetic_speak(engine, summary)
            else:
                empathetic_speak(engine, "What would you like to know about?")
        
        elif "weather" in command:
            city = command.replace("weather", "").replace("in", "").strip()
            if city:
                weather = get_weather(city)
                empathetic_speak(engine, weather)
        elif "calculate" in command or "solve" in command:
            wolfram_query(command)

        # Applications & Web
        elif "open" in command or "launch" in command:
            open_application(command)
        elif any(x in command for x in [".com", ".org", ".in", ".net", "go to", "search"]):
            open_website_or_search(command)

        # System Commands
        elif "system report" in command:
            system_report()
        elif "network" in command:
            network_info()
        elif "lock" in command:
            lock_workstation()
        elif "health" in command:
            system_health_check()
        elif "summarize" in command and "http" in command:
            get_web_summary(command.split()[-1])
        elif "joke" in command:
            tell_joke()
        elif "meeting" in command:
            meeting_mode(engine)
        elif "contacts" in command:
            manage_contacts()

        else:
            empathetic_speak(engine, "Command not recognized. Try 'help' for options")

if __name__ == "__main__":
    main()