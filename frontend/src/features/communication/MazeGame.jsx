import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, RotateCcw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

const mazes = {
    easy: {
        name: 'Straight Path',
        grid: [
            ['S', '.', '.', '.', 'E'],
        ],
        start: { x: 0, y: 0 },
        end: { x: 4, y: 0 },
    },
    medium: {
        name: 'One Turn',
        grid: [
            ['S', '.', '.', 'W', 'W'],
            ['W', 'W', '.', 'W', 'W'],
            ['W', 'W', '.', '.', 'E'],
        ],
        start: { x: 0, y: 0 },
        end: { x: 4, y: 2 },
    },
    advanced: {
        name: 'Multiple Turns',
        grid: [
            ['S', '.', 'W', 'W', 'W'],
            ['W', '.', 'W', '.', '.'],
            ['W', '.', '.', '.', 'W'],
            ['W', 'W', 'W', '.', 'W'],
            ['W', 'W', 'W', '.', 'E'],
        ],
        start: { x: 0, y: 0 },
        end: { x: 4, y: 4 },
    },
};

export default function MazeGame() {
    const [difficulty, setDifficulty] = useState('easy');
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isComplete, setIsComplete] = useState(false);
    const [moves, setMoves] = useState(0);

    const maze = mazes[difficulty];

    const saveGameStats = async (movesCount, completed) => {
        try {
            await fetch('http://localhost:8000/api/games/maze/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    difficulty,
                    moves: movesCount,
                    completed
                })
            });
        } catch (error) {
            console.error('Failed to save game stats:', error);
        }
    };

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (isComplete) return;

            const key = e.key.toLowerCase();
            if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
                e.preventDefault();
                handleMove(key);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [position, isComplete]);

    const handleMove = (direction) => {
        let newX = position.x;
        let newY = position.y;

        switch (direction) {
            case 'arrowup':
                newY = Math.max(0, position.y - 1);
                break;
            case 'arrowdown':
                newY = Math.min(maze.grid.length - 1, position.y + 1);
                break;
            case 'arrowleft':
                newX = Math.max(0, position.x - 1);
                break;
            case 'arrowright':
                newX = Math.min(maze.grid[0].length - 1, position.x + 1);
                break;
        }

        // Check if new position is valid (not a wall)
        if (maze.grid[newY][newX] !== 'W') {
            setPosition({ x: newX, y: newY });
            const newMoves = moves + 1;
            setMoves(newMoves);

            // Check if reached the end
            if (newX === maze.end.x && newY === maze.end.y) {
                setIsComplete(true);
                saveGameStats(newMoves, true);
            }
        }
    };

    const resetGame = () => {
        setPosition({ ...maze.start });
        setIsComplete(false);
        setMoves(0);
    };

    const changeDifficulty = (level) => {
        setDifficulty(level);
        setPosition({ ...mazes[level].start });
        setIsComplete(false);
        setMoves(0);
    };

    const getCellClass = (x, y) => {
        const cell = maze.grid[y][x];
        
        if (x === position.x && y === position.y) {
            return 'bg-blue-500 border-blue-600';
        }
        if (cell === 'S') {
            return 'bg-green-300 dark:bg-green-700 border-green-500';
        }
        if (cell === 'E') {
            return 'bg-yellow-300 dark:bg-yellow-600 border-yellow-500';
        }
        if (cell === 'W') {
            return 'bg-zinc-800 dark:bg-zinc-900 border-zinc-900';
        }
        return 'bg-white dark:bg-zinc-700 border-zinc-300 dark:border-zinc-600';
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
                                ? 'bg-emerald-500 text-white'
                                : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                        }`}
                    >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                    </button>
                ))}
            </div>

            {/* Instructions */}
            <div className="text-center bg-emerald-100 dark:bg-emerald-900/30 rounded-lg p-4">
                <h3 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">
                    {maze.name}
                </h3>
                <p className="text-sm text-emerald-600 dark:text-emerald-400">
                    Navigate from 🟢 Start to 🟡 End
                </p>
                <div className="flex items-center gap-2 justify-center mt-2 text-xs text-emerald-600 dark:text-emerald-400">
                    <span>Moves: {moves}</span>
                </div>
            </div>

            {/* Maze Grid */}
            <div className="flex justify-center">
                <div className="inline-block bg-zinc-200 dark:bg-zinc-800 p-4 rounded-xl">
                    {maze.grid.map((row, y) => (
                        <div key={y} className="flex">
                            {row.map((cell, x) => (
                                <motion.div
                                    key={`${x}-${y}`}
                                    className={`w-16 h-16 border-2 ${getCellClass(x, y)} flex items-center justify-center font-bold text-2xl`}
                                    animate={
                                        x === position.x && y === position.y
                                            ? { scale: [1, 1.1, 1] }
                                            : {}
                                    }
                                    transition={{ duration: 0.3 }}
                                >
                                    {x === position.x && y === position.y && '😊'}
                                    {cell === 'S' && x !== position.x && '🟢'}
                                    {cell === 'E' && x !== position.x && '🟡'}
                                </motion.div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* Control Buttons */}
            <div className="space-y-2">
                <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
                    Use arrow keys or buttons below
                </p>
                <div className="flex flex-col items-center gap-2">
                    <motion.button
                        onClick={() => handleMove('arrowup')}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        disabled={isComplete}
                        className="p-3 bg-emerald-500 text-white rounded-lg disabled:opacity-50"
                    >
                        <ArrowUp className="w-6 h-6" />
                    </motion.button>
                    <div className="flex gap-2">
                        <motion.button
                            onClick={() => handleMove('arrowleft')}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            disabled={isComplete}
                            className="p-3 bg-emerald-500 text-white rounded-lg disabled:opacity-50"
                        >
                            <ArrowLeft className="w-6 h-6" />
                        </motion.button>
                        <motion.button
                            onClick={() => handleMove('arrowdown')}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            disabled={isComplete}
                            className="p-3 bg-emerald-500 text-white rounded-lg disabled:opacity-50"
                        >
                            <ArrowDown className="w-6 h-6" />
                        </motion.button>
                        <motion.button
                            onClick={() => handleMove('arrowright')}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            disabled={isComplete}
                            className="p-3 bg-emerald-500 text-white rounded-lg disabled:opacity-50"
                        >
                            <ArrowRight className="w-6 h-6" />
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Success State */}
            {isComplete && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 bg-green-100 dark:bg-green-900/30 rounded-xl"
                >
                    <CheckCircle className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
                    <p className="text-xl font-bold text-green-700 dark:text-green-300 mb-2">
                        You Did It! 🎉
                    </p>
                    <p className="text-sm text-green-600 dark:text-green-400">
                        Completed in {moves} moves!
                    </p>
                </motion.div>
            )}

            {/* Reset Button */}
            <div className="flex justify-center">
                <motion.button
                    onClick={resetGame}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl font-medium"
                >
                    <RotateCcw className="w-4 h-4" />
                    New Game
                </motion.button>
            </div>
        </div>
    );
}
