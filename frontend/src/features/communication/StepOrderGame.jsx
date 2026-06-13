import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, RotateCcw, Droplet, Sparkles, Sunrise, User } from 'lucide-react';

const routines = {
    washHands: {
        name: 'Wash Hands',
        icon: Droplet,
        steps: [
            { id: 1, text: 'Turn on tap', icon: '🚰' },
            { id: 2, text: 'Wet hands', icon: '💧' },
            { id: 3, text: 'Apply soap', icon: '🧼' },
            { id: 4, text: 'Rinse hands', icon: '💦' },
            { id: 5, text: 'Dry hands', icon: '🧻' },
        ],
    },
    brushTeeth: {
        name: 'Brush Teeth',
        icon: Sparkles,
        steps: [
            { id: 1, text: 'Get toothbrush', icon: '🪥' },
            { id: 2, text: 'Put toothpaste', icon: '🧴' },
            { id: 3, text: 'Brush teeth', icon: '😁' },
            { id: 4, text: 'Rinse mouth', icon: '💧' },
            { id: 5, text: 'Put away brush', icon: '✅' },
        ],
    },
    getReady: {
        name: 'Get Ready for School',
        icon: Sunrise,
        steps: [
            { id: 1, text: 'Wake up', icon: '⏰' },
            { id: 2, text: 'Get dressed', icon: '👕' },
            { id: 3, text: 'Eat breakfast', icon: '🍳' },
            { id: 4, text: 'Pack bag', icon: '🎒' },
            { id: 5, text: 'Leave home', icon: '🚪' },
        ],
    },
};

export default function StepOrderGame() {
    const [selectedRoutine, setSelectedRoutine] = useState('washHands');
    const [userOrder, setUserOrder] = useState([]);
    const [availableSteps, setAvailableSteps] = useState(() => 
        [...routines.washHands.steps].sort(() => Math.random() - 0.5)
    );
    const [isComplete, setIsComplete] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const [attempts, setAttempts] = useState(0);

    const routine = routines[selectedRoutine];

    const saveGameStats = async (correct, attemptCount) => {
        try {
            await fetch('http://localhost:8000/api/games/step-order/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    routine: selectedRoutine,
                    correct,
                    attempts: attemptCount
                })
            });
        } catch (error) {
            console.error('Failed to save game stats:', error);
        }
    };

    const handleStepClick = (step) => {
        setUserOrder([...userOrder, step]);
        setAvailableSteps(availableSteps.filter(s => s.id !== step.id));

        if (userOrder.length + 1 === routine.steps.length) {
            // Check if order is correct
            const finalOrder = [...userOrder, step];
            const isCorrect = finalOrder.every((s, i) => s.id === routine.steps[i].id);
            const currentAttempts = attempts + 1;
            
            if (isCorrect) {
                setIsComplete(true);
                setFeedback({ type: 'success', message: 'Perfect! Well done!' });
                saveGameStats(true, currentAttempts);
            } else {
                setFeedback({ type: 'retry', message: 'Try again - think about the order' });
                setAttempts(currentAttempts);
                setTimeout(() => resetGame(), 2000);
            }
        }
    };

    const resetGame = () => {
        setUserOrder([]);
        setAvailableSteps([...routine.steps].sort(() => Math.random() - 0.5));
        setIsComplete(false);
        setFeedback(null);
        // Don't reset attempts during retry
    };

    const changeRoutine = (routineKey) => {
        setSelectedRoutine(routineKey);
        setUserOrder([]);
        setAvailableSteps([...routines[routineKey].steps].sort(() => Math.random() - 0.5));
        setIsComplete(false);
        setFeedback(null);
        setAttempts(0);
    };

    const RoutineIcon = routine.icon;

    return (
        <div className="space-y-6">
            {/* Routine Selection */}
            <div className="flex gap-2 justify-center flex-wrap">
                {Object.entries(routines).map(([key, r]) => {
                    const Icon = r.icon;
                    return (
                        <button
                            key={key}
                            onClick={() => changeRoutine(key)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                                selectedRoutine === key
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                            }`}
                        >
                            <Icon className="w-4 h-4" />
                            {r.name}
                        </button>
                    );
                })}
            </div>

            {/* Instructions */}
            <div className="text-center bg-blue-100 dark:bg-blue-900/30 rounded-lg p-4">
                <div className="flex items-center gap-2 justify-center mb-2">
                    <RoutineIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-bold text-blue-700 dark:text-blue-300">{routine.name}</h3>
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                    Tap the steps in the correct order
                </p>
            </div>

            {/* Feedback */}
            <AnimatePresence>
                {feedback && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`text-center py-3 rounded-lg font-medium ${
                            feedback.type === 'success'
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                                : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                        }`}
                    >
                        {feedback.message}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* User's Order */}
            <div className="bg-zinc-100 dark:bg-zinc-800/50 rounded-xl p-4 min-h-24">
                <h4 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">Your Order:</h4>
                <div className="space-y-2">
                    {userOrder.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 bg-white dark:bg-zinc-700 rounded-lg p-3"
                        >
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white font-bold text-sm">
                                {index + 1}
                            </span>
                            <span className="text-2xl">{step.icon}</span>
                            <span className="font-medium text-zinc-900 dark:text-white">{step.text}</span>
                            {isComplete && <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />}
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Available Steps */}
            {!isComplete && (
                <div className="space-y-2">
                    <h4 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Available Steps:</h4>
                    <div className="grid gap-2">
                        {availableSteps.map((step) => (
                            <motion.button
                                key={step.id}
                                onClick={() => handleStepClick(step)}
                                whileHover={{ scale: 1.02, x: 5 }}
                                whileTap={{ scale: 0.98 }}
                                className="flex items-center gap-3 bg-white dark:bg-zinc-700 rounded-lg p-4 border-2 border-zinc-200 dark:border-zinc-600 hover:border-blue-400 transition-all"
                            >
                                <span className="text-2xl">{step.icon}</span>
                                <span className="font-medium text-zinc-900 dark:text-white text-left">
                                    {step.text}
                                </span>
                            </motion.button>
                        ))}
                    </div>
                </div>
            )}

            {/* Success State */}
            {isComplete && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 bg-green-100 dark:bg-green-900/30 rounded-xl"
                >
                    <CheckCircle className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
                    <p className="text-xl font-bold text-green-700 dark:text-green-300 mb-2">
                        Perfect! You got it right!
                    </p>
                    <p className="text-sm text-green-600 dark:text-green-400">
                        Great job with {routine.name}!
                    </p>
                </motion.div>
            )}

            {/* Reset Button */}
            <div className="flex justify-center">
                <motion.button
                    onClick={resetGame}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-xl font-medium"
                >
                    <RotateCcw className="w-4 h-4" />
                    Try Again
                </motion.button>
            </div>
        </div>
    );
}
