import { useState, useEffect, useCallback } from 'react';
import useTextToSpeech from '../../hooks/useTextToSpeech';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Gamepad2, Trophy, Star, RefreshCw, Sparkles, CheckCircle2, XCircle } from 'lucide-react';

const categories = [
    {
        name: "Basic Needs",
        items: [
            { label: "Yes", icon: "👍", text: "Yes" },
            { label: "No", icon: "👎", text: "No" },
            { label: "Restroom", icon: "🚽", text: "I need to use the restroom" },
            { label: "Hungry", icon: "🍔", text: "I am hungry" },
            { label: "Thirsty", icon: "💧", text: "I am thirsty" },
            { label: "Help", icon: "🆘", text: "I need help" },
        ]
    },
    {
        name: "Feelings",
        items: [
            { label: "Happy", icon: "😊", text: "I feel happy" },
            { label: "Sad", icon: "😢", text: "I feel sad" },
            { label: "Tired", icon: "😴", text: "I am tired" },
            { label: "Angry", icon: "😠", text: "I feel angry" },
            { label: "Confused", icon: "🤔", text: "I am confused" },
            { label: "Overwhelmed", icon: "🤯", text: "I feel overwhelmed" },
        ]
    },
    {
        name: "Greetings",
        items: [
            { label: "Hello", icon: "👋", text: "Hello" },
            { label: "Goodbye", icon: "👋", text: "Goodbye" },
            { label: "Thank You", icon: "🙏", text: "Thank you" },
            { label: "Please", icon: "🤝", text: "Please" },
        ]
    },
    {
        name: "Activities",
        items: [
            { label: "Play", icon: "🎮", text: "I want to play" },
            { label: "Read", icon: "📚", text: "I want to read" },
            { label: "Music", icon: "🎵", text: "I want to listen to music" },
            { label: "Break", icon: "☕", text: "I need a break" },
            { label: "Outside", icon: "🌳", text: "I want to go outside" },
            { label: "Watch TV", icon: "📺", text: "I want to watch TV" },
        ]
    }
];

// Flatten items for game logic
const allItems = categories.flatMap(cat => cat.items);

export default function AACBoard() {
    const { speak, isSpeaking } = useTextToSpeech();

    // Game State
    const [isGameMode, setIsGameMode] = useState(false);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [targetItem, setTargetItem] = useState(null);
    const [feedback, setFeedback] = useState(null); // 'correct', 'incorrect', null

    const startNewRound = useCallback(() => {
        const randomItem = allItems[Math.floor(Math.random() * allItems.length)];
        setTargetItem(randomItem);
        setFeedback(null);
        // Announce the target
        setTimeout(() => speak(`Find: ${randomItem.label}`), 500);
    }, [speak]);

    useEffect(() => {
        if (isGameMode && !targetItem) {
            startNewRound();
        }
    }, [isGameMode, targetItem, startNewRound]);

    const handleItemClick = (item) => {
        if (!isGameMode) {
            // Normal Mode: Just speak
            speak(item.text);
            return;
        }

        // Game Mode Logic
        if (item.label === targetItem.label) {
            // Correct
            setScore(prev => prev + 10 + (streak * 2));
            setStreak(prev => prev + 1);
            setFeedback('correct');
            speak("Correct! Well done!");
            setTimeout(startNewRound, 1500);
        } else {
            // Incorrect
            setStreak(0);
            setFeedback('incorrect');
            speak("Try again.");
            setTimeout(() => setFeedback(null), 1000);
        }
    };

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-xl shadow-zinc-200/50 dark:shadow-none border border-zinc-200 dark:border-zinc-800">
            {/* Header / Game Controls */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsGameMode(!isGameMode)}
                        className={`p-3 rounded-2xl flex items-center gap-2 transition-all ${isGameMode
                                ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30'
                                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                            }`}
                    >
                        <Gamepad2 className="w-6 h-6" />
                        <span className="font-bold">{isGameMode ? 'Exit Game' : 'Play Game'}</span>
                    </button>

                    {!isGameMode && (
                        <div>
                            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Communication Board</h2>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">Tap to speak</p>
                        </div>
                    )}
                </div>

                {isGameMode && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-4"
                    >
                        <div className="flex items-center gap-2 px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-xl">
                            <Trophy className="w-5 h-5" />
                            <span className="font-bold">{score}</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-xl">
                            <Star className="w-5 h-5" />
                            <span className="font-bold">x{streak}</span>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Game Challenge Banner */}
            <AnimatePresence>
                {isGameMode && targetItem && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mb-6 overflow-hidden"
                    >
                        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 rounded-2xl p-6 text-white text-center relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-xl font-medium mb-1">Find this symbol:</h3>
                                <div className="text-3xl font-bold flex items-center justify-center gap-3">
                                    <span className="bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm">
                                        {targetItem.label}
                                    </span>
                                    <button
                                        onClick={() => speak(targetItem.label)}
                                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                                    >
                                        <Volume2 className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>

                            {/* Background decoration */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Board Grid */}
            <div className="space-y-6">
                {categories.map((category, catIdx) => (
                    <motion.div
                        key={category.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: catIdx * 0.1 }}
                    >
                        <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
                            {category.name}
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                            {category.items.map((item, itemIdx) => {
                                const isTarget = isGameMode && targetItem?.label === item.label;
                                const isCorrect = feedback === 'correct' && isTarget;
                                const isIncorrect = feedback === 'incorrect' && isTarget; // This logic typically highlights the clicked one, but simple approach is ok

                                return (
                                    <motion.button
                                        key={item.label}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={
                                            isCorrect ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } :
                                                feedback === 'incorrect' && isGameMode ? { x: [0, 5, -5, 0] } :
                                                    { opacity: 1, scale: 1 }
                                        }
                                        transition={{ delay: catIdx * 0.1 + itemIdx * 0.05 }}
                                        onClick={() => handleItemClick(item)}
                                        className={`
                                            relative flex flex-col items-center justify-center p-4 h-24 rounded-2xl transition-all group border
                                            ${isGameMode
                                                ? 'cursor-pointer' // Keep consistent style in game mode
                                                : ''
                                            }
                                            bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-800 dark:to-zinc-700 
                                            hover:from-violet-50 hover:to-fuchsia-50 dark:hover:from-violet-900/20 dark:hover:to-fuchsia-900/20
                                            border-zinc-200 dark:border-zinc-700 hover:border-violet-300 dark:hover:border-violet-700
                                        `}
                                        aria-label={isGameMode ? `Select ${item.label}` : `Say ${item.label}`}
                                    >
                                        <span className="text-3xl mb-2 group-hover:scale-110 transition-transform" role="img" aria-hidden="true">{item.icon}</span>
                                        <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors">{item.label}</span>

                                        {/* Feedback Overlays */}
                                        <AnimatePresence>
                                            {isCorrect && (
                                                <motion.div
                                                    initial={{ scale: 0, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    exit={{ scale: 0, opacity: 0 }}
                                                    className="absolute inset-0 bg-green-500/20 rounded-2xl flex items-center justify-center backdrop-blur-[1px]"
                                                >
                                                    <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400 drop-shadow-md" />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

