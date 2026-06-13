import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Calendar, TrendingUp, Award, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function RoutineProgressChart() {
    const [progressData, setProgressData] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRoutineData();
    }, []);

    const loadRoutineData = async () => {
        try {
            // Load progress data
            const progressRes = await fetch('http://localhost:8000/api/routines/progress');
            const progress = await progressRes.json();
            
            // Transform data for chart
            const chartData = progress.dates.map((date, index) => ({
                date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                'Completions': progress.completions_per_day[index],
                'Success Rate': progress.completion_rate[index]
            }));
            
            setProgressData(chartData);

            // Load routine stats
            const statsRes = await fetch('http://localhost:8000/api/routines/stats');
            const statsData = await statsRes.json();
            setStats(statsData);
            
            setLoading(false);
        } catch (error) {
            console.error('Failed to load routine data:', error);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-blue-500 mx-auto mb-4 animate-pulse" />
                <p className="text-zinc-600 dark:text-zinc-400">Loading routine progress...</p>
            </div>
        );
    }

    if (!stats || Object.keys(stats).length === 0) {
        return (
            <div className="text-center py-8 bg-zinc-100 dark:bg-zinc-800/50 rounded-xl">
                <Calendar className="w-12 h-12 text-zinc-400 mx-auto mb-4" />
                <p className="text-zinc-600 dark:text-zinc-400">No routine data yet</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-2">
                    Complete some daily routines to see your progress!
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Routine Stats Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(stats).map(([routineName, routineStats]) => (
                    <motion.div
                        key={routineName}
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <Calendar className="w-5 h-5 text-blue-500" />
                            <Award className="w-4 h-4 text-blue-400" />
                        </div>
                        <h4 className="font-semibold text-zinc-900 dark:text-white mb-2 text-sm">
                            {routineName}
                        </h4>
                        <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                            {Math.round(routineStats.completion_rate)}%
                        </p>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400">
                            {routineStats.total_completions} of {routineStats.total_attempts} completed
                        </p>
                        {routineStats.average_time > 0 && (
                            <div className="flex items-center gap-1 mt-2 text-xs text-zinc-500 dark:text-zinc-500">
                                <Clock className="w-3 h-3" />
                                {Math.round(routineStats.average_time / 60)}min avg
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Progress Chart */}
            {progressData.length > 0 && (
                <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center gap-3 mb-6">
                        <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                            7-Day Routine Completion Trend
                        </h3>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={progressData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                                <XAxis 
                                    dataKey="date" 
                                    stroke="#9CA3AF"
                                    style={{ fontSize: '12px' }}
                                />
                                <YAxis 
                                    stroke="#9CA3AF"
                                    style={{ fontSize: '12px' }}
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
                                <Bar 
                                    dataKey="Completions" 
                                    fill="#3B82F6" 
                                    radius={[8, 8, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}

            {/* Tips Section */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-3 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Daily Routine Tips
                </h4>
                <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                    <li className="flex items-start gap-2">
                        <span className="text-blue-500">•</span>
                        <span>Complete routines at the same time each day for better habit formation</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-blue-500">•</span>
                        <span>Use the audio guidance feature to help remember each step</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-blue-500">•</span>
                        <span>Track your progress here to see improvement over time</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
