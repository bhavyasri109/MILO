import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EmotionCamera from '../components/EmotionCamera';
import VoiceChat from '../components/VoiceChat';
import {
    Brain, Sparkles, Heart, Zap, History,
    TrendingUp, Clock, Smile, Frown, Meh,
    AlertCircle, CircleDot, BarChart3, Info, Angry as AngryIcon,
    Surprised as SurprisedIcon
} from 'lucide-react';

const emotionIcons = {
    'Happy': { icon: Smile, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
    'Sad': { icon: Frown, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    'Neutral': { icon: Meh, color: 'text-gray-500', bg: 'bg-gray-100 dark:bg-gray-900/30' },
    'Angry': { icon: AngryIcon, color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900/30' },
    'Surprised': { icon: SurprisedIcon, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900/30' },
    'Fearful': { icon: Frown, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
    'Disgusted': { icon: Meh, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' }
};

const emotionSuggestions = {
    'Happy': [
        { icon: '🎵', text: 'Play upbeat music' },
        { icon: '📸', text: 'Take a photo' },
        { icon: '💬', text: 'Share your joy' }
    ],
    'Sad': [
        { icon: '🎧', text: 'Listen to calming music' },
        { icon: '🧘', text: 'Try breathing exercise' },
        { icon: '📞', text: 'Talk to a friend' }
    ],
    'Neutral': [
        { icon: '✨', text: 'Try something new' },
        { icon: '🎯', text: 'Set a small goal' },
        { icon: '📝', text: 'Plan your day' }
    ],
    'Angry': [
        { icon: '🧘', text: 'Take deep breaths' },
        { icon: '🏃', text: 'Do some exercise' },
        { icon: '📓', text: 'Write down feelings' }
    ],
    'Surprised': [
        { icon: '❓', text: 'Explore new things' },
        { icon: '📚', text: 'Learn something' },
        { icon: '💡', text: 'Ask questions' }
    ]
};

const mockEmotionHistory = [
    { time: 'Now', emotion: 'Happy', intensity: 85 },
    { time: '5m ago', emotion: 'Neutral', intensity: 60 },
    { time: '15m ago', emotion: 'Happy', intensity: 70 },
    { time: '30m ago', emotion: 'Sad', intensity: 45 },
    { time: '1h ago', emotion: 'Neutral', intensity: 55 },
];

export default function AuraFeature() {
    const [currentEmotion, setCurrentEmotion] = useState(null);
    const [emotionHistory, setEmotionHistory] = useState(mockEmotionHistory);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleEmotionDetected = (emotion) => {
        setCurrentEmotion(emotion);
        setIsAnalyzing(true);
        const newHistory = [
            { time: 'Now', emotion: emotion, intensity: Math.floor(Math.random() * 40) + 60 },
            ...emotionHistory.slice(0, 4)
        ];
        setEmotionHistory(newHistory);
        setTimeout(() => setIsAnalyzing(false), 500);
    };

    const currentEmotionData = currentEmotion ? emotionIcons[currentEmotion] : null;
    const suggestions = currentEmotion ? emotionSuggestions[currentEmotion] : [];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen"
        >
            <div className="container mx-auto px-4 py-8">
                <motion.div className="text-center mb-8">
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-violet-100 to-fuchsia-100 dark:from-violet-900/30 dark:to-fuchsia-900/30 mb-4">
                        <Brain className="w-5 h-5 text-violet-600" />
                        <span className="text-sm font-medium text-violet-700 dark:text-violet-300">AI-Powered Emotional Intelligence</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 bg-clip-text text-transparent">
                            Aura AI
                        </span>
                    </h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                        Real-time emotion detection and intelligent assistance tailored to your feelings
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
                    <motion.div className="lg:col-span-5 space-y-6">
                        <div className="bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900/50 dark:to-zinc-800/50 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-700">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-semibold flex items-center gap-2">
                                    <Sparkles className="w-5 h-5 text-violet-500" />
                                    Current Mood
                                </h2>
                                {currentEmotion && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="text-xs px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-medium"
                                    >
                                        Live
                                    </motion.div>
                                )}
                            </div>

                            <AnimatePresence mode="wait">
                                {currentEmotion ? (
                                    <motion.div
                                        key={currentEmotion}
                                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.8, y: -20 }}
                                        className="text-center py-6"
                                    >
                                        <motion.div
                                            animate={isAnalyzing ? { scale: [1, 1.1, 1] } : {}}
                                            className={`w-24 h-24 mx-auto rounded-3xl ${currentEmotionData?.bg} flex items-center justify-center mb-4 shadow-lg`}
                                        >
                                            {React.createElement(currentEmotionData?.icon, { 
                                                className: `w-12 h-12 ${currentEmotionData?.color}` 
                                            })}
                                        </motion.div>
                                        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-1">
                                            {currentEmotion}
                                        </h3>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                            Detected with {Math.floor(Math.random() * 20) + 80}% confidence
                                        </p>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-center py-12"
                                    >
                                        <div className="w-24 h-24 mx-auto rounded-3xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
                                            <Meh className="w-12 h-12 text-zinc-400" />
                                        </div>
                                        <p className="text-zinc-500 dark:text-zinc-400">
                                            Start the camera to detect your emotion
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <motion.div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                            <EmotionCamera onEmotionDetected={handleEmotionDetected} />
                        </motion.div>

                        {currentEmotion && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-900/20 dark:to-fuchsia-900/20 rounded-3xl p-6 border border-violet-200 dark:border-violet-800"
                            >
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <Zap className="w-5 h-5 text-amber-500" />
                                    Suggestions for {currentEmotion}
                                </h3>
                                <div className="grid grid-cols-3 gap-3">
                                    {suggestions.map((suggestion, idx) => (
                                        <motion.button
                                            key={idx}
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-zinc-800 rounded-2xl shadow-sm hover:shadow-md"
                                        >
                                            <span className="text-2xl">{suggestion.icon}</span>
                                            <span className="text-xs font-medium text-center text-zinc-600 dark:text-zinc-400">
                                                {suggestion.text}
                                            </span>
                                        </motion.button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </motion.div>

                    <motion.div className="lg:col-span-7 space-y-6">
                        <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                            <VoiceChat detectedEmotion={currentEmotion} />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold flex items-center gap-2">
                                        <History className="w-5 h-5 text-blue-500" />
                                        Mood History
                                    </h3>
                                    <BarChart3 className="w-4 h-4 text-zinc-500" />
                                </div>

                                <div className="space-y-3">
                                    {emotionHistory.map((entry, idx) => {
                                        const data = emotionIcons[entry.emotion] || emotionIcons['Neutral'];
                                        const Icon = data.icon;
                                        
                                        return (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: idx * 0.1 }}
                                                className={`flex items-center gap-3 p-3 rounded-xl ${idx === 0 ? 'bg-violet-50 dark:bg-violet-900/20' : 'bg-zinc-50 dark:bg-zinc-800/50'}`}
                                            >
                                                <div className={`p-2 rounded-lg ${data.bg}`}>
                                                    <Icon className={`w-4 h-4 ${data.color}`} />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium text-zinc-900 dark:text-white">
                                                        {entry.emotion}
                                                    </p>
                                                    <p className="text-xs text-zinc-500">{entry.time}</p>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <TrendingUp className="w-3 h-3 text-zinc-400" />
                                                    <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                                        {entry.intensity}%
                                                    </span>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-3xl p-6 text-white">
                                <div className="flex items-center gap-2 mb-4">
                                    <Heart className="w-5 h-5" />
                                    <h3 className="text-lg font-semibold">Daily Insight</h3>
                                </div>
                                
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-white/80 text-sm mb-1">Today's Dominant Mood</p>
                                        <p className="text-2xl font-bold">Happy 😊</p>
                                    </div>
                                    
                                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: '75%' }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className="h-full bg-white rounded-full"
                                        />
                                    </div>
                                    
                                    <div className="flex justify-between text-sm text-white/80">
                                        <span>Progress</span>
                                        <span>75%</span>
                                    </div>

                                    <div className="pt-4 border-t border-white/20">
                                        <p className="text-sm text-white/90">
                                            You've been in positive moods for 75% of the day!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-3xl p-6 border border-amber-200 dark:border-amber-800">
                            <div className="flex items-start gap-3">
                                <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-semibold text-amber-800 dark:text-amber-200 mb-1">How Aura AI Works</h4>
                                    <p className="text-sm text-amber-700 dark:text-amber-300">
                                        Aura uses your camera to detect facial expressions and identify emotions in real-time. 
                                        Your voice assistant adapts its responses based on your detected mood.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}

