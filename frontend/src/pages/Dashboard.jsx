import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import ProgressChart from '../features/dashboard/ProgressChart';
import SafetyTracker from '../features/dashboard/SafetyTracker';
import GameProgressChart from '../features/dashboard/GameProgressChart';
import RoutineProgressChart from '../features/dashboard/RoutineProgressChart';
import { BarChart3, TrendingUp, Award, Shield, Calendar, Target, Sparkles, CheckCircle, Clock, MessageSquare, Gamepad2, Mail, Volume2, Send } from 'lucide-react';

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

export default function Dashboard() {
    const [routines, setRoutines] = useState([]);
    const [stats, setStats] = useState({ streak: 0, tasksCompleted: 0, goalsAchieved: 0, safetyScore: 0 });
    const [loading, setLoading] = useState(true);
    const [email, setEmail] = useState('');
    const [language, setLanguage] = useState('en');
    const [sendingReport, setSendingReport] = useState(false);
    const [reportMessage, setReportMessage] = useState('');

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            // Load routines
            const routinesRes = await fetch('http://localhost:8000/api/routines');
            const routinesData = await routinesRes.json();
            setRoutines(routinesData.routines || []);

            // Load stats
            const statsRes = await fetch('http://localhost:8000/api/dashboard/stats');
            const statsData = await statsRes.json();
            setStats(statsData);

            setLoading(false);
        } catch (error) {
            console.error('Failed to load dashboard data:', error);
            setLoading(false);
        }
    };

    const toggleRoutineComplete = async (routineId) => {
        setRoutines(routines.map(r => 
            r.id === routineId ? { ...r, completed: !r.completed } : r
        ));
    };

    const sendVoiceReport = async () => {
        if (!email) {
            setReportMessage('Please enter your email address');
            return;
        }

        setSendingReport(true);
        setReportMessage('');

        try {
            const response = await fetch('http://localhost:8000/api/progress/voice-report', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, language })
            });

            const data = await response.json();

            if (response.ok) {
                const langNames = { en: 'English', te: 'Telugu', hi: 'Hindi' };
                setReportMessage(`✅ Voice progress report sent successfully in ${langNames[language]}! Check your email.`);
                setEmail('');
            } else {
                setReportMessage(`❌ Error: ${data.detail}`);
            }
        } catch (error) {
            setReportMessage('❌ Failed to send report. Please try again.');
            console.error('Error sending voice report:', error);
        } finally {
            setSendingReport(false);
            setTimeout(() => setReportMessage(''), 5000);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-pink-500 mx-auto mb-4 animate-pulse" />
                    <p className="text-zinc-600 dark:text-zinc-400">Loading dashboard...</p>
                </div>
            </div>
        );
    }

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
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-900/30 dark:to-rose-900/30 mb-4">
                            <BarChart3 className="w-5 h-5 text-pink-600" />
                            <span className="text-sm font-medium text-pink-700 dark:text-pink-300">Progress Tracking</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-pink-600 via-rose-600 to-pink-600 bg-clip-text text-transparent">
                                Dashboard
                            </span>
                        </h1>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                            Monitor progress, track achievements, routines, and communication activities
                        </p>
                    </motion.header>

                    <motion.div variants={itemVariants}>
                        <div className="grid md:grid-cols-4 gap-4 mb-8">
                            {[
                                { icon: Clock, label: 'Streak', value: `${stats.streak} days`, color: 'from-emerald-400 to-teal-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
                                { icon: MessageSquare, label: 'Tasks Done', value: stats.tasksCompleted.toString(), color: 'from-amber-400 to-orange-500', bg: 'bg-amber-100 dark:bg-amber-900/30' },
                                { icon: Target, label: 'Goals Met', value: `${stats.goalsAchieved}/10`, color: 'from-violet-400 to-purple-500', bg: 'bg-violet-100 dark:bg-violet-900/30' },
                                { icon: Shield, label: 'Safety Score', value: `${stats.safetyScore}%`, color: 'from-blue-400 to-cyan-500', bg: 'bg-blue-100 dark:bg-blue-900/30' }
                            ].map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.03, y: -4 }}
                                    className="bg-white dark:bg-zinc-800 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-700 shadow-lg"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                                            <stat.icon className="w-5 h-5 text-white" />
                                        </div>
                                        <span className="text-xs px-2 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-medium">
                                            {stat.value}
                                        </span>
                                    </div>
                                    <h3 className="text-sm text-zinc-500 dark:text-zinc-400">{stat.label}</h3>
                                    <div className="mt-2 h-1.5 bg-zinc-100 dark:bg-zinc-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${parseInt(stat.value) || 75}%` }}
                                            transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                                            className={`h-full bg-gradient-to-r ${stat.color} rounded-full`}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Voice Progress Report Section */}
                    <motion.div variants={itemVariants}>
                        <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 dark:from-purple-900/20 dark:via-pink-900/20 dark:to-rose-900/20 rounded-3xl p-8 border border-purple-200 dark:border-purple-800">
                            <div className="flex items-start gap-6">
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                                        <Volume2 className="w-8 h-8 text-white" />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Mail className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                                        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                                            Voice Progress Report
                                        </h3>
                                    </div>
                                    <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                                        Get a comprehensive audio summary of your progress sent directly to your email. 
                                        Includes game statistics, routine completions, and overall achievements.
                                    </p>
                                    
                                    {/* Language Selection */}
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                                            Select Language / भाषा चुनें / భాష ఎంచుకోండి
                                        </label>
                                        <div className="grid grid-cols-3 gap-3">
                                            {[
                                                { code: 'en', name: 'English', flag: '🇬🇧', native: 'English' },
                                                { code: 'te', name: 'Telugu', flag: '🇮🇳', native: 'తెలుగు' },
                                                { code: 'hi', name: 'Hindi', flag: '🇮🇳', native: 'हिंदी' }
                                            ].map((lang) => (
                                                <button
                                                    key={lang.code}
                                                    onClick={() => setLanguage(lang.code)}
                                                    className={`p-3 rounded-xl border-2 transition-all ${
                                                        language === lang.code
                                                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30'
                                                            : 'border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 hover:border-purple-300'
                                                    }`}
                                                >
                                                    <div className="text-2xl mb-1">{lang.flag}</div>
                                                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                                                        {lang.native}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email address"
                                            className="flex-1 px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 transition-all"
                                            disabled={sendingReport}
                                        />
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={sendVoiceReport}
                                            disabled={sendingReport}
                                            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            {sendingReport ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-5 h-5" />
                                                    Send Report
                                                </>
                                            )}
                                        </motion.button>
                                    </div>
                                    
                                    {reportMessage && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`mt-4 p-4 rounded-xl ${
                                                reportMessage.includes('✅') 
                                                    ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border border-green-300 dark:border-green-700' 
                                                    : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border border-red-300 dark:border-red-700'
                                            }`}
                                        >
                                            {reportMessage}
                                        </motion.div>
                                    )}
                                    
                                    <div className="mt-4 flex items-start gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                                        <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                        <p>
                                            The report includes a high-quality MP3 audio file with clear, crisp narration in your selected language.
                                            Perfect for listening while traveling or relaxing.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-8">
                                <div className="bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30 rounded-3xl p-8 border border-pink-200 dark:border-pink-800">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-3 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500">
                                            <BarChart3 className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Progress Analytics</h2>
                                            <p className="text-sm text-zinc-500 dark:text-zinc-400">Track your growth over time</p>
                                        </div>
                                    </div>
                                    <ProgressChart />
                                </div>
                            </div>
                            <div className="space-y-8">
                                {/* Daily Routines */}
                                <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 rounded-3xl p-8 border border-orange-200 dark:border-orange-800">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500">
                                            <Calendar className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Daily Routines</h2>
                                            <p className="text-sm text-zinc-500 dark:text-zinc-400">Track today's routines</p>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        {routines.map((routine) => (
                                            <motion.div
                                                key={routine.id}
                                                whileHover={{ scale: 1.02 }}
                                                onClick={() => toggleRoutineComplete(routine.id)}
                                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                                    routine.completed
                                                        ? 'bg-green-100 dark:bg-green-900/30 border-green-300 dark:border-green-700'
                                                        : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700'
                                                }`}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                                            routine.completed
                                                                ? 'bg-green-500 border-green-500'
                                                                : 'border-zinc-300 dark:border-zinc-600'
                                                        }`}>
                                                            {routine.completed && <CheckCircle className="w-4 h-4 text-white" />}
                                                        </div>
                                                        <div>
                                                            <h3 className="font-semibold text-zinc-900 dark:text-white">{routine.name}</h3>
                                                            <p className="text-xs text-zinc-500">{routine.steps.length} steps</p>
                                                        </div>
                                                    </div>
                                                    {routine.completed && (
                                                        <span className="text-xs px-3 py-1 rounded-full bg-green-500 text-white font-medium">
                                                            Done
                                                        </span>
                                                    )}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-3xl p-8 border border-blue-200 dark:border-blue-800">
                                    <SafetyTracker />
                                </div>

                                <div className="bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-3xl p-6 text-white">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Sparkles className="w-6 h-6" />
                                        <h3 className="text-lg font-bold">Quick Insights</h3>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur">
                                            <Calendar className="w-5 h-5" />
                                            <span className="text-sm">Routines completed: {routines.filter(r => r.completed).length}/{routines.length}</span>
                                        </div>
                                        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur">
                                            <TrendingUp className="w-5 h-5" />
                                            <span className="text-sm">Communication improved this week</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800">
                            <div className="flex items-center gap-3 mb-6">
                                <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Routine Completion & Tracking</h2>
                            </div>
                            <RoutineProgressChart />
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800">
                            <div className="flex items-center gap-3 mb-6">
                                <Gamepad2 className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Game Progress & Improvement</h2>
                            </div>
                            <GameProgressChart />
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800">
                            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">Recent Achievements</h2>
                            <div className="grid md:grid-cols-4 gap-4">
                                {[
                                    { icon: '🌟', title: '7 Day Streak', desc: 'Consistent progress', locked: false },
                                    { icon: '💬', title: 'Chat Master', desc: 'Completed 50 chats', locked: false },
                                    { icon: '📅', title: 'Routine Hero', desc: '10 routines completed', locked: false },
                                    { icon: '🎯', title: 'Goal Getter', desc: 'First goal achieved', locked: true }
                                ].map((achievement, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ scale: 1.02 }}
                                        className={`p-6 rounded-2xl border text-center ${achievement.locked 
                                            ? 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700 opacity-60' 
                                            : 'bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-900/20 dark:to-fuchsia-900/20 border-violet-200 dark:border-violet-800'
                                        }`}
                                    >
                                        <span className="text-4xl mb-3 block">{achievement.icon}</span>
                                        <h3 className="font-bold text-zinc-900 dark:text-white">{achievement.title}</h3>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400">{achievement.desc}</p>
                                        {achievement.locked && (
                                            <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-zinc-200 dark:bg-zinc-700">
                                                Locked
                                            </span>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );
}

