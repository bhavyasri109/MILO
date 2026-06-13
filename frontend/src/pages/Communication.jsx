import { motion } from 'framer-motion';
import { useState } from 'react';
import SpeechToText from '../features/communication/SpeechToText';
import TextToSpeech from '../features/communication/TextToSpeech';
import AACBoard from '../features/communication/AACBoard';
import ColorSortingGame from '../features/communication/ColorSortingGame';
import StepOrderGame from '../features/communication/StepOrderGame';
import MazeGame from '../features/communication/MazeGame';
import { MessageSquare, Mic, Volume2, Type, Sparkles, Gamepad2, Palette, ListOrdered, Map } from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

export default function Communication() {
    const [activeGame, setActiveGame] = useState(null);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen"
        >
            <div className="container mx-auto px-4">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-8"
                >
                    <motion.header variants={itemVariants} className="text-center mb-8">
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 mb-4">
                            <MessageSquare className="w-5 h-5 text-blue-600" />
                            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Communication Support</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                                Communication
                            </span>
                        </h1>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                            Tools to support verbal and non-verbal communication tailored to your needs
                        </p>
                    </motion.header>

                    <motion.div variants={itemVariants}>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-3xl p-8 border border-blue-200 dark:border-blue-800">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500">
                                        <Mic className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Speech to Text</h2>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Convert your voice to text</p>
                                    </div>
                                </div>
                                <SpeechToText />
                            </div>

                            <div className="bg-gradient-to-br from-cyan-50 to-emerald-50 dark:from-cyan-950/30 dark:to-emerald-950/30 rounded-3xl p-8 border border-cyan-200 dark:border-cyan-800">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500">
                                        <Volume2 className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Text to Speech</h2>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Let AI speak for you</p>
                                    </div>
                                </div>
                                <TextToSpeech />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-950/30 dark:to-fuchsia-950/30 rounded-3xl p-8 border border-violet-200 dark:border-violet-800">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500">
                                    <Type className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-zinc-900 dark:text-white">AAC Communication Board</h2>
                                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Quick phrases for everyday communication</p>
                                </div>
                            </div>
                            <AACBoard />
                        </div>
                    </motion.div>

                    <motion.div 
                        variants={itemVariants}
                        className="bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 rounded-3xl p-8 text-white"
                    >
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="p-4 rounded-2xl bg-white/20 backdrop-blur">
                                    <Sparkles className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold">AI Assistant</h3>
                                    <p className="text-white/80">Get help composing messages and sentences</p>
                                </div>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-3 bg-white text-violet-600 rounded-xl font-semibold shadow-lg"
                            >
                                Try AI Writer
                            </motion.button>

                    {/* Interactive Games Section */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="flex items-center gap-3 justify-center">
                            <Gamepad2 className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                                Learning Games
                            </h2>
                        </div>

                        {/* Game Selection */}
                        {!activeGame ? (
                            <div className="grid md:grid-cols-3 gap-6">
                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    onClick={() => setActiveGame('color')}
                                    className="bg-gradient-to-br from-red-50 via-yellow-50 to-green-50 dark:from-red-950/20 dark:via-yellow-950/20 dark:to-green-950/20 rounded-3xl p-8 border-2 border-red-200 dark:border-red-800 cursor-pointer group"
                                >
                                    <div className="flex flex-col items-center text-center gap-4">
                                        <div className="p-4 rounded-2xl bg-gradient-to-br from-red-500 to-yellow-500 group-hover:scale-110 transition-transform">
                                            <Palette className="w-8 h-8 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
                                                Color Sorting
                                            </h3>
                                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                                Match shapes with colors
                                            </p>
                                        </div>
                                        <button className="px-6 py-2 bg-white dark:bg-zinc-800 text-red-600 dark:text-red-400 rounded-lg font-medium">
                                            Play Now
                                        </button>
                                    </div>
                                </motion.div>

                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    onClick={() => setActiveGame('steps')}
                                    className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-3xl p-8 border-2 border-blue-200 dark:border-blue-800 cursor-pointer group"
                                >
                                    <div className="flex flex-col items-center text-center gap-4">
                                        <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 group-hover:scale-110 transition-transform">
                                            <ListOrdered className="w-8 h-8 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
                                                Step Order
                                            </h3>
                                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                                Arrange daily routine steps
                                            </p>
                                        </div>
                                        <button className="px-6 py-2 bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 rounded-lg font-medium">
                                            Play Now
                                        </button>
                                    </div>
                                </motion.div>

                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    onClick={() => setActiveGame('maze')}
                                    className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-3xl p-8 border-2 border-emerald-200 dark:border-emerald-800 cursor-pointer group"
                                >
                                    <div className="flex flex-col items-center text-center gap-4">
                                        <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 group-hover:scale-110 transition-transform">
                                            <Map className="w-8 h-8 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
                                                Simple Maze
                                            </h3>
                                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                                Navigate to the end
                                            </p>
                                        </div>
                                        <button className="px-6 py-2 bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 rounded-lg font-medium">
                                            Play Now
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        ) : (
                            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                                        {activeGame === 'color' && 'Color Sorting Game'}
                                        {activeGame === 'steps' && 'Step Order Game'}
                                        {activeGame === 'maze' && 'Simple Maze Game'}
                                    </h3>
                                    <motion.button
                                        onClick={() => setActiveGame(null)}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-4 py-2 bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg font-medium"
                                    >
                                        ← Back to Games
                                    </motion.button>
                                </div>
                                
                                {activeGame === 'color' && <ColorSortingGame />}
                                {activeGame === 'steps' && <StepOrderGame />}
                                {activeGame === 'maze' && <MazeGame />}
                            </div>
                        )}
                    </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );
}

