"""
FACIAL EMOTION INTEGRATION MODULE
Runs face.py emotion detection simultaneously with aura-ai.py
Captures facial emotion data to enhance autism support features
"""

import threading
import queue
import time
import cv2
import numpy as np
from datetime import datetime
import os
import json

class FacialEmotionDetector:
    """
    Runs facial emotion detection in background thread
    Captures results to enhance autism support
    """
    
    def __init__(self):
        self.running = False
        self.emotion_queue = queue.Queue(maxsize=10)
        self.detection_thread = None
        self.current_emotion = None
        self.emotion_history = []
        self.model = None
        self.facecasc = None
        
        # Autism support tracking
        self.session_data = {
            "start_time": None,
            "facial_emotions": [],  # For caregiver summary
            "stress_indicators": 0,  # Count of negative emotions
            "positive_indicators": 0,  # Count of positive emotions
            "neutral_count": 0
        }
        
        # Load model and cascade
        self._initialize_model()
    
    def _initialize_model(self):
        """Load TensorFlow model and face cascade"""
        try:
            from tensorflow.keras.models import load_model
            
            # Try to load model
            model_paths = [
                'emotion_fast_model.h5',
                'emotion_fast_final.h5',
                'model.h5',
                'Emotion-detection/src/model.h5'
            ]
            
            for model_path in model_paths:
                if os.path.exists(model_path):
                    print(f"🔄 Loading facial emotion model: {model_path}")
                    self.model = load_model(model_path)
                    print(f"✅ Facial emotion model loaded")
                    break
            
            if self.model is None:
                print("⚠️ Facial emotion model not found. Run 'py -3.11 train_fast.py' first.")
                return False
            
            # Load face cascade
            cascade_paths = [
                'haarcascade_frontalface_default.xml',
                'Emotion-detection/src/haarcascade_frontalface_default.xml',
                cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
            ]
            
            for cascade_path in cascade_paths:
                if os.path.exists(cascade_path):
                    self.facecasc = cv2.CascadeClassifier(cascade_path)
                    break
            
            if self.facecasc is None:
                self.facecasc = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
            
            return True
            
        except Exception as e:
            print(f"⚠️ Could not initialize facial emotion detection: {e}")
            print("   This is optional. Voice-based emotion detection will continue.")
            return False