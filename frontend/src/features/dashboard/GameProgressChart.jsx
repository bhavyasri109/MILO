import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Gamepad2, Award } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function GameProgressChart() {
    const [progressData, setProgressData] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadGameData();
    }, []);

    const loadGameData = async () => {
        try {
            // Load progress data
            const progressRes = await fetch('http://localhost:8000/api/games/progress');
            const progress = await progressRes.json();
            
            // Transform data for chart
            const chartData = progress.dates.map((date, index) => ({
                date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                'Color Sorting': progress.color_sorting_scores[index],
                'Step Order': progress.step_order_scores[index],
                'Maze': progress.maze_scores[index]
            }));
            
            setProgressData(chartData);

            // Load summary stats
            const statsRes = await fetch('http://localhost:8000/api/games/stats');
            const statsData = await statsRes.json();
            setStats(statsData);
            
            setLoading(false);
        } catch (error) {
            console.error('Failed to load game data:', error);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center py-8">
                <Gamepad2 className="w-12 h-12 text-violet-500 mx-auto mb-4 animate-pulse" />
                <p className="text-zinc-600 dark:text-zinc-400">Loading game progress...</p>
            </div>
        );
    }

    if (!stats) {
        return (
            <div className="text-center py-8 bg-zinc-100 dark:bg-zinc-800/50 rounded-xl">
                <Gamepad2 className="w-12 h-12 text-zinc-400 mx-auto mb-4" />
                <p className="text-zinc-600 dark:text-zinc-400">No game data yet</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-2">
                    Play some games to see your progress!
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Game Stats Summary */}
            <div className="grid md:grid-cols-3 gap-4">
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-red-50 to-yellow-50 dark:from-red-950/20 dark:to-yellow-950/20 rounded-xl p-6 border border-red-200 dark:border-red-800"
                >
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-zinc-900 dark:text-white">Color Sorting</h4>
                        <Award className="w-5 h-5 text-red-500" />
                    </div>
                    <p className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">
                        {Math.round(stats.color_sorting.average_accuracy)}%
                    </p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {stats.color_sorting.total_games} games played
                    </p>
                </motion.div>

                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800"
                >
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-zinc-900 dark:text-white">Step Order</h4>
                        <Award className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                        {Math.round(stats.step_order.success_rate)}%
                    </p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {stats.step_order.total_games} games played
                    </p>
                </motion.div>

                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-xl p-6 border border-emerald-200 dark:border-emerald-800"
                >
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-zinc-900 dark:text-white">Maze</h4>
                        <Award className="w-5 h-5 text-emerald-500" />
                    </div>
                    <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">
                        {Math.round(stats.maze.average_moves)}
                    </p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        Avg moves · {stats.maze.total_games} games
                    </p>
                </motion.div>
            </div>

            {/* Progress Chart */}
            {progressData.length > 0 && (
                <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center gap-3 mb-6">
                        <TrendingUp className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                            7-Day Progress Trend
                        </h3>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={progressData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                                <XAxis 
                                    dataKey="date" 
                                    stroke="#9CA3AF"
                                    style={{ fontSize: '12px' }}
                                />
                                <YAxis 
                                    stroke="#9CA3AF"
                                    style={{ fontSize: '12px' }}
                                    domain={[0, 100]}
                                />
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: '#1F2937',
                                        border: '1px solid #374151',
                                        borderRadius: '8px',
                                        color: '#F9FAFB'
                                    }}
                                />
                                <Legend />
                                <Line 
                                    type="monotone" 
                                    dataKey="Color Sorting" 
                                    stroke="#EF4444" 
                                    strokeWidth={2}
                                    dot={{ fill: '#EF4444', r: 4 }}
                                    activeDot={{ r: 6 }}
                                />
                                <Line 
                                    type="monotone" 
                                    dataKey="Step Order" 
                                    stroke="#3B82F6" 
                                    strokeWidth={2}
                                    dot={{ fill: '#3B82F6', r: 4 }}
                                    activeDot={{ r: 6 }}
                                />
                                <Line 
                                    type="monotone" 
                                    dataKey="Maze" 
                                    stroke="#10B981" 
                                    strokeWidth={2}
                                    dot={{ fill: '#10B981', r: 4 }}
                                    activeDot={{ r: 6 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}

            {/* Improvement Tips */}
            <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-950/20 dark:to-fuchsia-950/20 rounded-xl p-6 border border-violet-200 dark:border-violet-800">
                <h4 className="font-semibold text-violet-900 dark:text-violet-100 mb-3 flex items-center gap-2">
                    <Gamepad2 className="w-5 h-5" />
                    Keep Improving!
                </h4>
                <ul className="space-y-2 text-sm text-violet-700 dark:text-violet-300">
                    <li className="flex items-start gap-2">
                        <span className="text-violet-500">•</span>
                        <span>Practice games daily to see steady improvement</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-violet-500">•</span>
                        <span>Try increasing difficulty when you feel comfortable</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-violet-500">•</span>
                        <span>Take breaks between games - learning happens during rest too!</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
