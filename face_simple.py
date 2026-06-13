"""
Simple Face Emotion Detection using OpenCV
Works without TensorFlow - uses facial landmarks and expressions
"""
import cv2
import numpy as np
import argparse

def detect_smile(face_roi):
    """Detect smile using Haar Cascade"""
    smile_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_smile.xml')
    smiles = smile_cascade.detectMultiScale(face_roi, scaleFactor=1.8, minNeighbors=20, minSize=(25, 25))
    return len(smiles) > 0

def detect_eyes(face_roi):
    """Detect eyes using Haar Cascade"""
    eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')
    eyes = eye_cascade.detectMultiScale(face_roi, scaleFactor=1.1, minNeighbors=5)
    return len(eyes)

def analyze_emotion(face_roi):
    """Enhanced emotion analysis using multiple facial features"""
    gray = cv2.cvtColor(face_roi, cv2.COLOR_BGR2GRAY) if len(face_roi.shape) == 3 else face_roi
    
    # Detect smile
    smile_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_smile.xml')
    smiles = smile_cascade.detectMultiScale(gray, scaleFactor=1.8, minNeighbors=20, minSize=(25, 25))
    has_smile = len(smiles) > 0
    
    # Detect eyes
    eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')
    eyes = eye_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5)
    num_eyes = len(eyes)
    
    # Calculate facial features
    brightness = np.mean(gray)
    contrast = np.std(gray)
    
    # Analyze eye region for sadness (droopy eyes)
    if num_eyes >= 2:
        eye_brightness = np.mean([gray[y:y+h, x:x+w] for x, y, w, h in eyes[:2]])
    else:
        eye_brightness = brightness
    
    # Mouth region analysis (bottom third of face)
    h, w = gray.shape
    mouth_region = gray[int(h*0.6):, :]
    mouth_brightness = np.mean(mouth_region)
    
    # Enhanced emotion detection rules
    emotion_scores = {
        'happy': 0,
        'sad': 0,
        'angry': 0,
        'surprised': 0,
        'neutral': 0
    }
    
    # Happy indicators
    if has_smile:
        emotion_scores['happy'] += 5
    if brightness > 100 and contrast > 40:
        emotion_scores['happy'] += 2
    if mouth_brightness > brightness:  # Brighter mouth = smile
        emotion_scores['happy'] += 1
    
    # Sad indicators
    if not has_smile and brightness < 90:
        emotion_scores['sad'] += 3
    if eye_brightness < brightness * 0.9:  # Dark eyes
        emotion_scores['sad'] += 2
    if contrast < 30:  # Low facial expression
        emotion_scores['sad'] += 1
    
    # Angry indicators
    if not has_smile and contrast > 50:
        emotion_scores['angry'] += 2
    if brightness < 80 and num_eyes >= 2:
        emotion_scores['angry'] += 2
    
    # Surprised indicators
    if num_eyes >= 2 and eye_brightness > brightness * 1.1:  # Wide eyes
        emotion_scores['surprised'] += 3
    if contrast > 55:
        emotion_scores['surprised'] += 1
    
    # Neutral - baseline
    emotion_scores['neutral'] = 2
    
    # Get dominant emotion
    dominant_emotion = max(emotion_scores.items(), key=lambda x: x[1])[0]
    confidence = emotion_scores[dominant_emotion] / sum(emotion_scores.values()) * 100
    
    # Emoji and color mapping
    emotion_display = {
        'happy': ('Happy 😊', (0, 255, 0)),
        'sad': ('Sad 😔', (255, 0, 0)),
        'angry': ('Angry 😠', (0, 0, 255)),
        'surprised': ('Surprised 😲', (255, 165, 0)),
        'neutral': ('Neutral 😐', (128, 128, 128))
    }
    
    label, color = emotion_display[dominant_emotion]
    return f"{label} ({confidence:.0f}%)", color

def main():
    parser = argparse.ArgumentParser(description='Simple Face Emotion Detection')
    parser.add_argument('--mode', default='webcam', choices=['webcam', 'image'], 
                        help='Mode: webcam or image')
    parser.add_argument('--image', help='Path to image file (for image mode)')
    args = parser.parse_args()

    # Load face cascade
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')

    if args.mode == 'webcam':
        print("🎥 Initializing webcam with DirectShow backend...")
        
        # Use DirectShow backend (proven to work from diagnostics)
        cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)
        
        if not cap.isOpened():
            print("❌ Could not open webcam with DirectShow")
            print("\n💡 Run 'python test_webcam.py' to diagnose camera issues")
            return
        
        # Set camera properties for better performance
        cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
        cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
        cap.set(cv2.CAP_PROP_FPS, 30)
        cap.set(cv2.CAP_PROP_BRIGHTNESS, 128)  # Increase brightness
        cap.set(cv2.CAP_PROP_AUTOFOCUS, 1)
        cap.set(cv2.CAP_PROP_AUTO_EXPOSURE, 1)
        
        # Wait for camera to warm up
        print("⏳ Warming up camera...")
        for i in range(10):
            cap.read()
        
        # Verify we can read frames
        ret, test_frame = cap.read()
        if not ret or test_frame is None:
            print("❌ Camera opened but cannot read frames")
            cap.release()
            return
        
        # Check if frame is completely black
        avg_brightness = np.mean(test_frame)
        print(f"📊 Camera initialized - Frame brightness: {avg_brightness:.1f}/255")
        
        if avg_brightness < 5:
            print("⚠️  WARNING: Camera feed appears very dark!")
            print("   - Check if camera lens is covered")
            print("   - Check lighting in the room")
            print("   - Try adjusting camera settings")
        
        print("✅ Webcam ready!")
        print("📸 Controls: Press 'Q' to quit | 'S' to save screenshot | 'B' to adjust brightness\n")
        screenshot_count = 0
        brightness_boost = 0
        
        while True:
            ret, frame = cap.read()
            if not ret or frame is None:
                print("⚠️ Warning: Frame grab failed, retrying...")
                continue
            
            # Apply brightness boost if needed
            if brightness_boost != 0:
                frame = cv2.convertScaleAbs(frame, alpha=1.0, beta=brightness_boost)

            # Convert to grayscale for face detection
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            
            # Check frame brightness and show warning
            avg_brightness = np.mean(frame)
            if avg_brightness < 20:
                cv2.putText(frame, "CAMERA VERY DARK - Press B to brighten", (10, 450),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 255), 2)
            
            # Detect faces
            faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))

            # Process each face
            for (x, y, w, h) in faces:
                # Extract face ROI
                face_roi = frame[y:y+h, x:x+w]
                
                # Analyze emotion
                emotion, color = analyze_emotion(face_roi)
                
                # Draw rectangle around face
                cv2.rectangle(frame, (x, y-10), (x+w, y+h+10), color, 3)
                
                # Put emotion text
                cv2.putText(frame, emotion, (x, y-20), 
                            cv2.FONT_HERSHEY_SIMPLEX, 0.9, color, 2, cv2.LINE_AA)
                
                # Add face count
                cv2.putText(frame, f"Face #{len(faces)}", (x+5, y+h-10),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1, cv2.LINE_AA)

            # Add instructions and status
            cv2.putText(frame, "Q:Quit | S:Save | B:Brightness", (10, 30),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2, cv2.LINE_AA)
            
            # Show brightness level
            cv2.putText(frame, f"Brightness: {avg_brightness:.0f} Boost:{brightness_boost}", (10, 60),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.5, (200, 200, 200), 1, cv2.LINE_AA)
            
            # Display the result
            cv2.imshow('Emotion Detection - Face Recognition', frame)

            # Handle key presses
            key = cv2.waitKey(1) & 0xFF
            if key == ord('q'):
                break
            elif key == ord('s'):
                screenshot_count += 1
                filename = f'emotion_screenshot_{screenshot_count}.jpg'
                cv2.imwrite(filename, frame)
                print(f"✅ Screenshot saved: {filename}")
            elif key == ord('b'):
                brightness_boost += 30
                if brightness_boost > 150:
                    brightness_boost = 0
                print(f"💡 Brightness boost: {brightness_boost}")

        cap.release()
        cv2.destroyAllWindows()
        print("✅ Webcam closed")

    elif args.mode == 'image':
        if not args.image:
            print("❌ Please provide --image path")
            return

        # Load image
        frame = cv2.imread(args.image)
        if frame is None:
            print(f"❌ Could not load image: {args.image}")
            return

        # Convert to grayscale
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        
        # Detect faces
        faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))

        print(f"Found {len(faces)} face(s)")

        # Process each face
        for i, (x, y, w, h) in enumerate(faces):
            # Extract face ROI
            face_roi = frame[y:y+h, x:x+w]
            
            # Analyze emotion
            emotion, color = analyze_emotion(face_roi)
            
            print(f"Face {i+1}: {emotion}")
            
            # Draw rectangle around face
            cv2.rectangle(frame, (x, y-10), (x+w, y+h+10), color, 3)
            
            # Put emotion text
            cv2.putText(frame, emotion, (x, y-20), 
                        cv2.FONT_HERSHEY_SIMPLEX, 0.9, color, 2, cv2.LINE_AA)

        # Save output
        output_path = 'output_emotion_simple.jpg'
        cv2.imwrite(output_path, frame)
        print(f"✅ Output saved: {output_path}")
        
        # Display image
        cv2.imshow('Emotion Detection Result', frame)
        print("Press any key to close...")
        cv2.waitKey(0)
        cv2.destroyAllWindows()

if __name__ == "__main__":
    main()
