# Aura-AI Usage Guide

## 🎯 Overview
Aura-AI is a multi-modal emotion detection system combining voice and facial analysis.

## 📦 Components

### 1. **Voice Assistant (aura-ai.py)**
- Advanced voice emotion detection using 11 audio features
- Features: pitch, energy, tempo, MFCC, tremor detection
- Run with: `python aura-ai.py`

### 2. **Facial Emotion Detection (face.py)**
- Uses trained CNN model for emotion recognition
- 7 emotions: Angry, Disgusted, Fearful, Happy, Neutral, Sad, Surprised
- Model: emotion_fast_model.h5 (5.4M params, 15 epochs)

### 3. **Simple Face Detection (face_simple.py)**
- Haar Cascade-based emotion analysis
- No TensorFlow required (Python 3.14 compatible)
- Run with: `python face_simple.py`

## 🚀 Quick Start

### Interactive Mode (Recommended):
```bash
py -3.11 face.py
```
This opens an interactive menu where you can:
- Choose webcam for real-time emotion detection
- Upload an image file using a file dialog
- Switch between modes easily

### Command-line Modes:

#### Webcam mode (real-time):
```bash
py -3.11 face.py --mode webcam
```

#### Image mode:
```bash
py -3.11 face.py --mode display --image path/to/image.jpg
```

### Run Voice Assistant:
```bash
python aura-ai.py
```

### Run Simple Face Detection:
```bash
python face_simple.py
```

## 🎓 Model Training

### Fast Training (Recommended):
```bash
py -3.11 train_fast.py
```
- Time: ~45 minutes
- Output: emotion_fast_model.h5

### VGG19 Training (Higher Accuracy):
```bash
py -3.11 train_vgg19.py
```
- Time: ~3 hours
- Output: emotion_vgg19_model.h5

## 📊 Dataset
- FER2013: 35,887 grayscale images (48x48)
- 7 emotion classes
- Prepared in: data/train/ and data/test/

## 🔧 Python Versions
- Python 3.11: For TensorFlow models (face.py, training scripts)
- Python 3.14: For main app (aura-ai.py, face_simple.py)

## 💡 Tips
1. Close other apps using webcam (Google Meet, Zoom) before running
2. Good lighting improves face detection accuracy
3. DirectShow backend (CAP_DSHOW) works best on Windows

## 📝 Model Files
- emotion_fast_model.h5: Fast-trained CNN (15 epochs)
- emotion_fast_final.h5: Final model with best weights
- haarcascade_frontalface_default.xml: Face detection cascade

## 🎨 Features
- **Interactive Menu**: Easy-to-use interface for choosing between webcam and image modes
- **File Dialog**: Upload images using native file browser
- **Real-time Emotion Detection**: Live webcam analysis
- **Confidence Scores**: See prediction confidence for each emotion
- **Visual Feedback**: Bounding boxes and labels on detected faces
- **Support for Multiple Formats**: JPG, PNG, BMP, GIF
- **Auto-save Results**: Image mode automatically saves annotated output
