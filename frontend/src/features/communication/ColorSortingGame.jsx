import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, RotateCcw, Star, Circle, Square } from 'lucide-react';

const shapes = {
    circle: Circle,
    square: Square,
    star: Star,
};

const colorBoxes = {
    easy: ['red', 'blue'],
    medium: ['red', 'blue', 'yellow'],
    advanced: ['red', 'blue', 'yellow', 'green'],
};

const generateItems = (difficulty) => {
    const colors = colorBoxes[difficulty];
    const shapeKeys = Object.keys(shapes);
    const items = [];
    
    for (let i = 0; i < 6; i++) {
        items.push({
            id: i,
            color: colors[Math.floor(Math.random() * colors.length)],
            shape: shapeKeys[Math.floor(Math.random() * shapeKeys.length)],
        });
    }
    return items;
};

export default function ColorSortingGame() {
    const [difficulty, setDifficulty] = useState('easy');
    const [items, setItems] = useState(() => generateItems('easy'));
    const [sorted, setSorted] = useState({});
    const [draggedItem, setDraggedItem] = useState(null);
    const [feedback, setFeedback] = useState(null);
    const [totalItems, setTotalItems] = useState(6);
    const [correctSorts, setCorrectSorts] = useState(0);
    const [incorrectAttempts, setIncorrectAttempts] = useState(0);

    const colors = colorBoxes[difficulty];

    const saveGameStats = async (itemsSorted, total, accuracy) => {
        try {
            await fetch('http://localhost:8000/api/games/color-sorting/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    difficulty,
                    items_sorted: itemsSorted,
                    total_items: total,
                    accuracy
                })
            });
        } catch (error) {
            console.error('Failed to save game stats:', error);
        }
    };

    const handleDragStart = (item) => {
        setDraggedItem(item);
    };

    const handleDrop = (color) => {
        if (!draggedItem) return;

        if (draggedItem.color === color) {
            // Correct placement
            setSorted({ ...sorted, [draggedItem.id]: color });
            setItems(items.filter(item => item.id !== draggedItem.id));
            setCorrectSorts(correctSorts + 1);
            setFeedback({ type: 'success', message: '✓ Great job!' });
            setTimeout(() => setFeedback(null), 1500);
            
            // Check if game is complete
            if (items.length === 1) {
                const accuracy = Math.round((correctSorts + 1) / (correctSorts + incorrectAttempts + 1) * 100);
                saveGameStats(correctSorts + 1, totalItems, accuracy);
            }
        } else {
            // Incorrect - gentle feedback
            setIncorrectAttempts(incorrectAttempts + 1);
            setFeedback({ type: 'retry', message: 'Try another box' });
            setTimeout(() => setFeedback(null), 1500);
        }
        setDraggedItem(null);
    };

    const resetGame = () => {
        const newItems = generateItems(difficulty);
        setItems(newItems);
        setTotalItems(newItems.length);
        setSorted({});
        setFeedback(null);
        setCorrectSorts(0);
        setIncorrectAttempts(0);
    };

    const changeDifficulty = (level) => {
        setDifficulty(level);
        const newItems = generateItems(level);
        setItems(newItems);
        setTotalItems(newItems.length);
        setSorted({});
        setFeedback(null);
        setCorrectSorts(0);
        setIncorrectAttempts(0);
    };

    const getColorClass = (color) => {
        const colorMap = {
            red: 'bg-red-500',
            blue: 'bg-blue-500',
            yellow: 'bg-yellow-400',
            green: 'bg-green-500',
        };
        return colorMap[color];
    };

    const getBorderColor = (color) => {
        const colorMap = {
            red: 'border-red-600',
            blue: 'border-blue-600',
            yellow: 'border-yellow-500',
            green: 'border-green-600',
        };
        return colorMap[color];
    };

    return (
        <div className="space-y-6">
            {/* Difficulty Selection */}
            <div className="flex gap-2 justify-center flex-wrap">
                {['easy', 'medium', 'advanced'].map((level) => (
                    <button
                        key={level}
                        onClick={() => changeDifficulty(level)}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${
                            difficulty === level
                                ? 'bg-violet-500 text-white'
                                : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                        }`}
                    >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                    </button>
                ))}
            </div>

            {/* Instructions */}
            <div className="text-center">
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Drag each shape into the matching color box
                </p>
            </div>

            {/* Feedback */}
            <AnimatePresence>
                {feedback && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`text-center py-2 rounded-lg ${
                            feedback.type === 'success'
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                                : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                        }`}
                    >
                        {feedback.message}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Color Boxes */}
            <div className="grid grid-cols-2 gap-4">
                {colors.map((color) => (
                    <motion.div
                        key={color}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => handleDrop(color)}
                        className={`h-32 rounded-xl border-4 ${getBorderColor(color)} ${getColorClass(color)} opacity-30 flex items-center justify-center`}
                        whileHover={{ scale: 1.02 }}
                    >
                        <span className="text-white font-bold text-lg capitalize">{color}</span>
                    </motion.div>
                ))}
            </div>

            {/* Items to Sort */}
            {items.length > 0 ? (
                <div className="flex flex-wrap gap-4 justify-center p-6 bg-zinc-100 dark:bg-zinc-800/50 rounded-xl min-h-32">
                    {items.map((item) => {
                        const ShapeIcon = shapes[item.shape];
                        return (
                            <motion.div
                                key={item.id}
                                draggable
                                onDragStart={() => handleDragStart(item)}
                                className={`cursor-move ${getColorClass(item.color)} p-4 rounded-lg shadow-lg`}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <ShapeIcon className="w-12 h-12 text-white" />
                            </motion.div>
                        );
                    })}
                </div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 bg-green-100 dark:bg-green-900/30 rounded-xl"
                >
                    <CheckCircle className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
                    <p className="text-xl font-bold text-green-700 dark:text-green-300">
                        All Sorted! Well Done!
                    </p>
                </motion.div>
            )}

            {/* Reset Button */}
            <div className="flex justify-center">
                <motion.button
                    onClick={resetGame}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 bg-violet-500 text-white rounded-xl font-medium"
                >
                    <RotateCcw className="w-4 h-4" />
                    New Game
                </motion.button>
            </div>
        </div>
    );
}
