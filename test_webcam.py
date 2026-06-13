"""
Webcam Diagnostic Tool
Tests different camera indices and backends to find working configuration
"""
import cv2
import sys

print("=" * 60)
print("🔍 WEBCAM DIAGNOSTIC TOOL")
print("=" * 60)

# Test backends
backends = [
    ("Default", None),
    ("DirectShow (DSHOW)", cv2.CAP_DSHOW),
    ("Media Foundation (MSMF)", cv2.CAP_MSMF),
    ("VFW", cv2.CAP_VFW),
]

print("\n📹 Testing camera indices and backends...\n")

working_configs = []

for camera_idx in range(3):  # Test cameras 0, 1, 2
    for backend_name, backend in backends:
        try:
            print(f"Testing Camera {camera_idx} with {backend_name}...", end=" ")
            
            if backend is not None:
                cap = cv2.VideoCapture(camera_idx, backend)
            else:
                cap = cv2.VideoCapture(camera_idx)
            
            if cap.isOpened():
                # Try to read a frame
                ret, frame = cap.read()
                if ret and frame is not None:
                    height, width = frame.shape[:2]
                    print(f"✅ SUCCESS! Resolution: {width}x{height}")
                    working_configs.append((camera_idx, backend_name, backend, width, height))
                else:
                    print("❌ Opened but can't read frame")
                cap.release()
            else:
                print("❌ Failed to open")
        except Exception as e:
            print(f"❌ Error: {e}")

print("\n" + "=" * 60)
print("📊 RESULTS")
print("=" * 60)

if working_configs:
    print(f"\n✅ Found {len(working_configs)} working configuration(s):\n")
    for idx, (cam_idx, backend_name, backend, w, h) in enumerate(working_configs, 1):
        print(f"{idx}. Camera {cam_idx} with {backend_name}")
        print(f"   Resolution: {w}x{h}")
        if backend == cv2.CAP_DSHOW:
            print(f"   ✨ RECOMMENDED - Use this configuration")
        print()
    
    # Test the best configuration
    print("🎬 Testing live preview with recommended config...")
    cam_idx, backend_name, backend, _, _ = working_configs[0]
    
    if backend is not None:
        cap = cv2.VideoCapture(cam_idx, backend)
    else:
        cap = cv2.VideoCapture(cam_idx)
    
    print(f"   Opening Camera {cam_idx} with {backend_name}...")
    print("   Press any key to close preview...\n")
    
    for i in range(30):  # Capture 30 frames
        ret, frame = cap.read()
        if ret:
            cv2.putText(frame, f"Camera {cam_idx} - {backend_name}", (10, 30),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
            cv2.putText(frame, "Press any key to close", (10, 60),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 1)
            cv2.imshow('Webcam Test - Working!', frame)
            if cv2.waitKey(100) != -1:
                break
    
    cap.release()
    cv2.destroyAllWindows()
    
    print("\n" + "=" * 60)
    print("✅ RECOMMENDATION:")
    print("=" * 60)
    print(f"\nUse Camera {working_configs[0][0]} with backend: {working_configs[0][1]}")
    print("\nTo use in your script:")
    print(f"cap = cv2.VideoCapture({working_configs[0][0]}, cv2.CAP_DSHOW)")
    
else:
    print("\n❌ NO WORKING CAMERAS FOUND!")
    print("\n💡 Troubleshooting Steps:")
    print("   1. Check if camera is connected (built-in or USB)")
    print("   2. Close other apps using camera (Teams, Zoom, Discord, etc.)")
    print("   3. Check Windows Privacy Settings:")
    print("      Settings > Privacy & Security > Camera")
    print("      - Enable 'Camera access'")
    print("      - Enable 'Let desktop apps access your camera'")
    print("   4. Update camera drivers in Device Manager")
    print("   5. Try rebooting your computer")
    print("   6. Test with Windows Camera app first")

print("\n" + "=" * 60)
