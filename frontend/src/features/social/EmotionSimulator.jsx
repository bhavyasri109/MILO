import { useState, useRef, useEffect } from 'react';
import { Camera, Smile, Frown, Meh, AlertCircle } from 'lucide-react';

export default function EmotionSimulator() {
    const videoRef = useRef(null);
    const [isCameraActive, setIsCameraActive] = useState(false);
    const [detectedEmotion, setDetectedEmotion] = useState(null);
    const [feedback, setFeedback] = useState("Neutral");

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                setIsCameraActive(true);
                simulateDetection();
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
            setFeedback("Camera access denied or unavailable.");
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = videoRef.current.srcObject.getTracks();
            tracks.forEach(track => track.stop());
            videoRef.current.srcObject = null;
            setIsCameraActive(false);
            setDetectedEmotion(null);
            setFeedback("Camera stopped.");
        }
    };

    const simulateDetection = () => {
        // Mock emotion detection loop
        const emotions = [
            { name: "Happy", icon: <Smile className="w-12 h-12 text-green-500" />, tip: "Great smile!" },
            { name: "Sad", icon: <Frown className="w-12 h-12 text-blue-500" />, tip: "You look a bit down." },
            { name: "Neutral", icon: <Meh className="w-12 h-12 text-gray-500" />, tip: "Relaxed face." },
            { name: "Surprised", icon: <AlertCircle className="w-12 h-12 text-yellow-500" />, tip: "Wide eyes!" },
        ];

        const interval = setInterval(() => {
            if (!videoRef.current?.srcObject) {
                clearInterval(interval);
                return;
            }
            const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
            setDetectedEmotion(randomEmotion);
            setFeedback(`Detected: ${randomEmotion.name} - ${randomEmotion.tip}`);
        }, 3000);
    };

    useEffect(() => {
        return () => {
            if (isCameraActive) stopCamera();
        };
    }, []);

    return (
        <div className="bg-card border rounded-xl p-6 shadow-sm w-full h-[600px] flex flex-col">
            <h2 className="text-xl font-semibold mb-4">Emotion Coach</h2>

            <div className="flex-1 bg-black rounded-lg overflow-hidden relative flex items-center justify-center">
                {isCameraActive ? (
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover transform scale-x-[-1]"
                    />
                ) : (
                    <div className="text-center text-muted-foreground p-6">
                        <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p>Ready to practice expressions?</p>
                        <p className="text-sm">Allow camera access to begin.</p>
                    </div>
                )}

                {/* Overlay for detection */}
                {isCameraActive && detectedEmotion && (
                    <div className="absolute top-4 right-4 bg-background/80 backdrop-blur p-4 rounded-xl flex flex-col items-center animate-in fade-in slide-in-from-top-4">
                        {detectedEmotion.icon}
                        <span className="font-bold mt-2">{detectedEmotion.name}</span>
                    </div>
                )}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm border p-3 rounded-lg bg-muted/50 w-full sm:w-auto flex-1 text-center sm:text-left">
                    <span className="font-semibold">AI Feedback:</span> {feedback}
                </div>

                <button
                    onClick={isCameraActive ? stopCamera : startCamera}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors w-full sm:w-auto ${isCameraActive
                            ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            : "bg-primary text-primary-foreground hover:bg-primary/90"
                        }`}
                >
                    {isCameraActive ? "Stop Camera" : "Start Camera"}
                </button>
            </div>
        </div>
    );
}
