import numpy as np
import argparse
import matplotlib.pyplot as plt
import cv2
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tkinter import Tk, filedialog
import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

# ------------------- Command line argument -------------------
ap = argparse.ArgumentParser()
ap.add_argument("--mode", help="train/display/webcam/interactive (default: interactive)")
ap.add_argument("--image", help="Path to image file (for display mode)")
args = ap.parse_args()
mode = args.mode if args.mode else "interactive"
image_path = args.image

# ------------------- Plot function -------------------
def plot_model_history(model_history):
    fig, axs = plt.subplots(1, 2, figsize=(15,5))
    # Accuracy
    axs[0].plot(range(1,len(model_history.history['accuracy'])+1), model_history.history['accuracy'])
    axs[0].plot(range(1,len(model_history.history['val_accuracy'])+1), model_history.history['val_accuracy'])
    axs[0].set_title('Model Accuracy')
    axs[0].set_ylabel('Accuracy')
    axs[0].set_xlabel('Epoch')
    axs[0].legend(['train', 'val'], loc='best')
    # Loss
    axs[1].plot(range(1,len(model_history.history['loss'])+1), model_history.history['loss'])
    axs[1].plot(range(1,len(model_history.history['val_loss'])+1), model_history.history['val_loss'])
    axs[1].set_title('Model Loss')
    axs[1].set_ylabel('Loss')
    axs[1].set_xlabel('Epoch')
    axs[1].legend(['train', 'val'], loc='best')
    fig.savefig('plot.png')
    plt.show()

# ------------------- Dataset paths -------------------
# Auto-detect data folder
possible_paths = [
    "Emotion-detection/src/data",
    "data",
    "../data",
    "/content/Emotion-detection/src/data",
    "/content/data"
]

DATA_DIR = None
for path in possible_paths:
    if os.path.exists(path):
        subfolders = os.listdir(path) if os.path.isdir(path) else []
        if "train" in subfolders and "test" in subfolders:
            DATA_DIR = path
            break

if DATA_DIR is None and mode == "train":
    raise FileNotFoundError("❌ Could not find 'data' folder with 'train' and 'test'.")

train_dir = os.path.join(DATA_DIR, "train") if DATA_DIR else None
val_dir   = os.path.join(DATA_DIR, "test") if DATA_DIR else None

num_train = 28709
num_val = 7178
batch_size = 64
num_epoch = 50

# ------------------- Data generators -------------------
if mode == "train":
    train_datagen = ImageDataGenerator(rescale=1./255)
    val_datagen = ImageDataGenerator(rescale=1./255)

    train_generator = train_datagen.flow_from_directory(
            train_dir,
            target_size=(48,48),
            batch_size=batch_size,
            color_mode="grayscale",
            class_mode='categorical')

    validation_generator = val_datagen.flow_from_directory(
            val_dir,
            target_size=(48,48),
            batch_size=batch_size,
            color_mode="grayscale",
            class_mode='categorical')

# ------------------- Model Loading -------------------
# Try to load pre-trained model
model_paths = [
    'emotion_fast_model.h5',      # New fast-trained model
    'emotion_fast_final.h5',       # Final fast model
    'model.h5',                     # Original model
    'Emotion-detection/src/model.h5',
    'model.weights.h5'
]

model = None
model_loaded = False

for model_path in model_paths:
    if os.path.exists(model_path):
        try:
            print(f"🔄 Loading model from {model_path}...")
            model = load_model(model_path)
            print(f"✅ Model loaded successfully from {model_path}")
            model_loaded = True
            break
        except Exception as e:
            print(f"⚠️ Failed to load {model_path}: {e}")
            continue

if not model_loaded:
    print("❌ No trained model found! Please ensure one of these exists:")
    for path in model_paths:
        print(f"  - {path}")
    print("\nRun 'py -3.11 train_fast.py' to train the model first.")
    exit(1)

# ------------------- Training -------------------
if mode == "train":
    print("❌ Training mode is deprecated. Use train_fast.py instead:")
    print("    py -3.11 train_fast.py")
    exit(1)

# ------------------- Webcam mode -------------------
elif mode == "webcam":
    # Dictionary for emotions
    emotion_dict = {0: "Angry", 1: "Disgusted", 2: "Fearful",
                    3: "Happy", 4: "Neutral", 5: "Sad", 6: "Surprised"}

    # Try different cascade paths
    cascade_paths = [
        'haarcascade_frontalface_default.xml',
        'Emotion-detection/src/haarcascade_frontalface_default.xml',
        cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
    ]
    
    facecasc = None
    for cascade_path in cascade_paths:
        if os.path.exists(cascade_path):
            facecasc = cv2.CascadeClassifier(cascade_path)
            print(f"✅ Using cascade: {cascade_path}")
            break
    
    if facecasc is None:
        facecasc = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')

    # Start webcam with DirectShow backend (works on Windows)
    print("🎥 Starting webcam... Press 'q' to quit")
    cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)
    
    if not cap.isOpened():
        print("❌ Could not open webcam with DirectShow, trying default...")
        cap = cv2.VideoCapture(0)
        
    if not cap.isOpened():
        print("❌ Could not open webcam")
        exit(1)
    
    while True:
        ret, frame = cap.read()
        if not ret:
            print("❌ Failed to grab frame")
            break
        
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        faces = facecasc.detectMultiScale(gray, scaleFactor=1.3, minNeighbors=5)

        for (x, y, w, h) in faces:
            cv2.rectangle(frame, (x, y-50), (x+w, y+h+10), (255, 0, 0), 2)
            roi_gray = gray[y:y+h, x:x+w]
            # Apply histogram equalization for better contrast
            roi_gray = cv2.equalizeHist(roi_gray)
            cropped_img = np.expand_dims(np.expand_dims(cv2.resize(roi_gray, (48,48)), -1), 0)
            # Normalize pixel values to match training data (0-1 range)
            cropped_img = cropped_img / 255.0
            prediction = model.predict(cropped_img, verbose=0)
            maxindex = int(np.argmax(prediction))
            
            # Display emotion with confidence
            confidence = prediction[0][maxindex] * 100
            label = f"{emotion_dict[maxindex]} ({confidence:.1f}%)"
            cv2.putText(frame, label, (x+5, y-60),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2, cv2.LINE_AA)

        cv2.imshow('Emotion Detection - Press Q to quit', frame)
        
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    cap.release()
    cv2.destroyAllWindows()
    print("✅ Webcam closed")

# ------------------- Display on image -------------------
elif mode == "display":
    if image_path is None:
        raise ValueError("❌ Provide --image argument with path to image file.")

    # dictionary for emotions
    emotion_dict = {0: "Angry", 1: "Disgusted", 2: "Fearful",
                    3: "Happy", 4: "Neutral", 5: "Sad", 6: "Surprised"}

    # read image
    frame = cv2.imread(image_path)
    if frame is None:
        raise ValueError(f"❌ Could not load image at {image_path}")

    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    
    # Try different cascade paths
    cascade_paths = [
        'haarcascade_frontalface_default.xml',
        'Emotion-detection/src/haarcascade_frontalface_default.xml',
        cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
    ]
    
    facecasc = None
    for cascade_path in cascade_paths:
        if os.path.exists(cascade_path):
            facecasc = cv2.CascadeClassifier(cascade_path)
            break
    
    if facecasc is None:
        facecasc = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    
    # Enhanced face detection
    faces = facecasc.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))
    
    if len(faces) == 0:
        # Try with more lenient parameters
        faces = facecasc.detectMultiScale(gray, scaleFactor=1.05, minNeighbors=3, minSize=(20, 20))
        print(f"⚠️ Using relaxed detection parameters")
    
    print(f"✅ Detected {len(faces)} face(s) in image")

    for (x, y, w, h) in faces:
        cv2.rectangle(frame, (x, y-50), (x+w, y+h+10), (255, 0, 0), 2)
        roi_gray = gray[y:y+h, x:x+w]
        # Apply histogram equalization for better contrast
        roi_gray = cv2.equalizeHist(roi_gray)
        cropped_img = np.expand_dims(np.expand_dims(cv2.resize(roi_gray, (48,48)), -1), 0)
        # Normalize pixel values to match training data (0-1 range)
        cropped_img = cropped_img / 255.0
        prediction = model.predict(cropped_img, verbose=0)
        maxindex = int(np.argmax(prediction))
        confidence = prediction[0][maxindex] * 100
        label = f"{emotion_dict[maxindex]} ({confidence:.1f}%)"
        cv2.putText(frame, label, (x+5, y-60),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2, cv2.LINE_AA)

    # display image
    output_image_path = "output_emotion.jpg"
    cv2.imwrite(output_image_path, frame)
    print(f"✅ Output saved at {output_image_path}")
    
    # Show image
    cv2.imshow('Emotion Detection Result', frame)
    print("Press any key to close...")
    cv2.waitKey(0)
    cv2.destroyAllWindows()

# ------------------- Interactive mode (default) -------------------
elif mode == "interactive":
    print("\n" + "="*60)
    print("🎭 EMOTION DETECTION - INTERACTIVE MODE")
    print("="*60)
    
    # Dictionary for emotions
    emotion_dict = {0: "Angry", 1: "Disgusted", 2: "Fearful",
                    3: "Happy", 4: "Neutral", 5: "Sad", 6: "Surprised"}
    
    # Load cascade
    cascade_paths = [
        'haarcascade_frontalface_default.xml',
        'Emotion-detection/src/haarcascade_frontalface_default.xml',
        cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
    ]
    
    facecasc = None
    for cascade_path in cascade_paths:
        if os.path.exists(cascade_path):
            facecasc = cv2.CascadeClassifier(cascade_path)
            break
    
    if facecasc is None:
        facecasc = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    
    def process_image(img_path):
        """Process a single image and detect emotions"""
        frame = cv2.imread(img_path)
        if frame is None:
            print(f"❌ Could not load image at {img_path}")
            return
        
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        
        # Enhanced face detection - try multiple scale factors
        faces = facecasc.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))
        
        if len(faces) == 0:
            # Try with more lenient parameters
            faces = facecasc.detectMultiScale(gray, scaleFactor=1.05, minNeighbors=3, minSize=(20, 20))
        
        if len(faces) == 0:
            print("⚠️ No faces detected in the image")
            print("💡 Tips: Ensure face is clearly visible, well-lit, and frontal")
        else:
            print(f"✅ Detected {len(faces)} face(s)")
        
        for (x, y, w, h) in faces:
            cv2.rectangle(frame, (x, y-50), (x+w, y+h+10), (255, 0, 0), 2)
            roi_gray = gray[y:y+h, x:x+w]
            # Apply histogram equalization for better contrast
            roi_gray = cv2.equalizeHist(roi_gray)
            cropped_img = np.expand_dims(np.expand_dims(cv2.resize(roi_gray, (48,48)), -1), 0)
            # Normalize pixel values to match training data (0-1 range)
            cropped_img = cropped_img / 255.0
            prediction = model.predict(cropped_img, verbose=0)
            maxindex = int(np.argmax(prediction))
            confidence = prediction[0][maxindex] * 100
            label = f"{emotion_dict[maxindex]} ({confidence:.1f}%)"
            cv2.putText(frame, label, (x+5, y-60),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2, cv2.LINE_AA)
            print(f"  👤 Face detected: {emotion_dict[maxindex]} ({confidence:.1f}% confidence)")
        
        # Save and display
        output_path = "output_emotion.jpg"
        cv2.imwrite(output_path, frame)
        print(f"  💾 Output saved: {output_path}")
        
        cv2.imshow('Emotion Detection - Press any key to continue', frame)
        cv2.waitKey(0)
        cv2.destroyAllWindows()
    
    def run_webcam():
        """Run webcam emotion detection"""
        print("\n🎥 Starting webcam... Press 'q' to quit")
        cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)
        
        if not cap.isOpened():
            print("❌ Could not open webcam with DirectShow, trying default...")
            cap = cv2.VideoCapture(0)
            
        if not cap.isOpened():
            print("❌ Could not open webcam")
            return
        
        while True:
            ret, frame = cap.read()
            if not ret:
                print("❌ Failed to grab frame")
                break
            
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            faces = facecasc.detectMultiScale(gray, scaleFactor=1.3, minNeighbors=5)

            for (x, y, w, h) in faces:
                cv2.rectangle(frame, (x, y-50), (x+w, y+h+10), (255, 0, 0), 2)
                roi_gray = gray[y:y+h, x:x+w]
                # Apply histogram equalization for better contrast
                roi_gray = cv2.equalizeHist(roi_gray)
                cropped_img = np.expand_dims(np.expand_dims(cv2.resize(roi_gray, (48,48)), -1), 0)
                # Normalize pixel values to match training data (0-1 range)
                cropped_img = cropped_img / 255.0
                prediction = model.predict(cropped_img, verbose=0)
                maxindex = int(np.argmax(prediction))
                confidence = prediction[0][maxindex] * 100
                label = f"{emotion_dict[maxindex]} ({confidence:.1f}%)"
                cv2.putText(frame, label, (x+5, y-60),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2, cv2.LINE_AA)

            cv2.imshow('Emotion Detection - Press Q to quit', frame)
            
            if cv2.waitKey(1) & 0xFF == ord('q'):
                break

        cap.release()
        cv2.destroyAllWindows()
        print("✅ Webcam closed")
    
    # Main interactive loop
    while True:
        print("\n" + "-"*60)
        print("Choose an option:")
        print("  1. 📷 Webcam (Real-time emotion detection)")
        print("  2. 🖼️  Upload Image (Detect emotions from image file)")
        print("  3. ❌ Exit")
        print("-"*60)
        
        choice = input("Enter your choice (1/2/3): ").strip()
        
        if choice == "1":
            run_webcam()
        
        elif choice == "2":
            print("\n📂 Opening file dialog...")
            # Hide tkinter root window
            root = Tk()
            root.withdraw()
            root.attributes('-topmost', True)
            
            # Open file dialog
            file_path = filedialog.askopenfilename(
                title="Select an image file",
                filetypes=[
                    ("Image files", "*.jpg *.jpeg *.png *.bmp *.gif"),
                    ("All files", "*.*")
                ]
            )
            
            root.destroy()
            
            if file_path:
                print(f"📄 Processing: {file_path}")
                process_image(file_path)
            else:
                print("⚠️ No file selected")
        
        elif choice == "3":
            print("\n👋 Goodbye!")
            break
        
        else:
            print("⚠️ Invalid choice. Please enter 1, 2, or 3")

else:
    print("❌ Invalid mode. Use --mode train, --mode webcam, or --mode display --image <path>")
    print("Or run without arguments for interactive mode.")