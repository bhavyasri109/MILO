import { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, RefreshCw, Video, VideoOff, Sparkles } from 'lucide-react';

const EmotionCamera = ({ onEmotionDetected }) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const wsRef = useRef(null);
    const frameCountRef = useRef(0);
    const lastEmotionRef = useRef(null);
    const [isStreaming, setIsStreaming] = useState(false);
    const [error, setError] = useState(null);
    const [detectedEmotions, setDetectedEmotions] = useState([]);
    const [isConnecting, setIsConnecting] = useState(false);

    useEffect(() => {
        return () => {
            stopStreaming();
        };
    }, []);

    // Memoized stop streaming function
    const stopStreaming = useCallback(() => {
        if (videoRef.current && videoRef.current.srcObject) {
            videoRef.current.srcObject.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
        if (wsRef.current) {
            wsRef.current.close();
            wsRef.current = null;
        }
        setIsStreaming(false);
        setDetectedEmotions([]);
        setIsConnecting(false);
        
        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }, []);

    const startStreaming = useCallback(async () => {
        try {
            setIsConnecting(true);
            const stream = await navigator.mediaDevices.getUserMedia({ 
                video: { width: { ideal: 640 }, height: { ideal: 480 } }
            });
            videoRef.current.srcObject = stream;

            // Initialize WebSocket for emotion detection
            wsRef.current = new WebSocket('ws://localhost:8000/ws/emotion');

            wsRef.current.onopen = () => {
                setIsStreaming(true);
                setIsConnecting(false);
                setError(null);
                frameCountRef.current = 0;
                sendFrames();
            };

            wsRef.current.onmessage = (event) => {
                const results = JSON.parse(event.data);
                setDetectedEmotions(results);
                drawResults(results);
                
                // Only call callback on emotion change (optimize callback invocations)
                if (onEmotionDetected && results.length > 0) {
                    const currentEmotion = results[0].emotion;
                    if (currentEmotion !== lastEmotionRef.current) {
                        lastEmotionRef.current = currentEmotion;
                        onEmotionDetected(currentEmotion);
                    }
                }
            };

            wsRef.current.onerror = (err) => {
                console.error("WebSocket error:", err);
                setError("Connection to emotion server failed");
                stopStreaming();
                setIsConnecting(false);
            };

            wsRef.current.onclose = () => {
                setIsStreaming(false);
                setIsConnecting(false);
            };

        } catch (err) {
            console.error("Error accessing camera:", err);
            setError("Could not access camera");
            setIsConnecting(false);
        }
    }, [onEmotionDetected, stopStreaming]);

    const sendFrames = useCallback(() => {
        if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;

        const canvas = document.createElement('canvas');
        const video = videoRef.current;

        if (video.videoWidth === 0 || video.videoHeight === 0) {
            requestAnimationFrame(sendFrames);
            return;
        }

        // Optimize frame sending: skip frames for performance
        frameCountRef.current++;
        if (frameCountRef.current % 3 !== 0) {
            setTimeout(() => {
                if (isStreaming) requestAnimationFrame(sendFrames);
            }, 100);
            return;
        }

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Reduce quality for faster transmission (0.6 instead of 0.8)
        const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
        wsRef.current.send(dataUrl.split(',')[1]);

        setTimeout(() => {
            if (isStreaming) requestAnimationFrame(sendFrames);
        }, 100);
    }, [isStreaming]);

    const drawResults = useCallback((results) => {
        const canvas = canvasRef.current;
        const video = videoRef.current;

        if (!canvas || !video) return;

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        results.forEach(result => {
            const [x, y, w, h] = result.box;
            const emotion = result.emotion;
            const confidence = result.confidence.toFixed(1);

            // Draw glowing box
            ctx.shadowColor = '#8b5cf6';
            ctx.shadowBlur = 15;
            ctx.strokeStyle = '#8b5cf6';
            ctx.lineWidth = 3;
            ctx.strokeRect(x, y, w, h);

            // Reset shadow
            ctx.shadowBlur = 0;

            // Draw label background
            const labelWidth = ctx.measureText(`${emotion} (${confidence}%)`).width + 16;
            ctx.fillStyle = 'rgba(139, 92, 246, 0.9)';
            ctx.roundRect(x, y - 28, labelWidth, 24, 4);
            ctx.fill();

            // Draw label text
            ctx.font = 'bold 12px system-ui';
            ctx.fillStyle = 'white';
            ctx.fillText(`${emotion} (${confidence}%)`, x + 8, y - 10);
        });
    }, []);

    return (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-zinc-900">
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="absolute top-0 left-0 w-full h-full object-cover"
            />
            <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 w-full h-full pointer-events-none"
            />

            {/* Scanning Line Effect */}
            {isStreaming && (
                <motion.div
                    animate={{ y: [0, 400, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-violet-500 to-transparent"
                    style={{ width: '100%' }}
                />
            )}

            {/* Status Indicator */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
                <AnimatePresence>
                    {isStreaming && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            className="flex items-center gap-2 px-3 py-1.5 bg-black/50 backdrop-blur rounded-full"
                        >
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="w-2 h-2 rounded-full bg-green-500"
                            />
                            <span className="text-xs text-white font-medium">Live</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Emotion Count */}
            <AnimatePresence>
                {detectedEmotions.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-violet-500/90 backdrop-blur rounded-full"
                    >
                        <Sparkles className="w-3 h-3 text-white" />
                        <span className="text-xs text-white font-medium">
                            {detectedEmotions.length} face{detectedEmotions.length > 1 ? 's' : ''} detected
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
                {!isStreaming && !isConnecting && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/80 backdrop-blur-sm"
                    >
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center mb-4 shadow-lg shadow-violet-500/30"
                        >
                            <Camera className="w-10 h-10 text-white" />
                        </motion.div>
                        <h3 className="text-xl font-bold text-white mb-2">Camera Access</h3>
                        <p className="text-zinc-400 text-center max-w-xs mb-6">
                            Allow camera access to enable real-time emotion detection powered by Aura AI
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={startStreaming}
                            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-semibold shadow-lg shadow-violet-500/30"
                        >
                            <Video className="w-5 h-5" />
                            Start Camera
                        </motion.button>
                    </motion.div>
                )}

                {isConnecting && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/90 backdrop-blur-sm"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full mb-4"
                        />
                        <p className="text-white font-medium">Connecting to Aura AI...</p>
                        <p className="text-zinc-400 text-sm">Initializing emotion detection</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {error && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/90 backdrop-blur-sm"
                >
                    <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
                        <Camera className="w-8 h-8 text-red-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Connection Error</h3>
                    <p className="text-zinc-400 text-center max-w-xs mb-6">{error}</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={startStreaming}
                        className="flex items-center gap-2 px-6 py-3 bg-zinc-700 text-white rounded-xl font-semibold"
                    >
                        <RefreshCw className="w-5 h-5" />
                        Retry
                    </motion.button>
                </motion.div>
            )}

            {isStreaming && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={stopStreaming}
                    className="absolute bottom-4 right-4 p-3 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition-colors"
                >
                    <VideoOff className="w-5 h-5" />
                </motion.button>
            )}
        </div>
    );
};

export default EmotionCamera;

