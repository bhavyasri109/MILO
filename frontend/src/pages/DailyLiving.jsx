import { motion } from 'framer-motion';
import RoutineManager from '../features/daily-living/RoutineManager';
import { Calendar, Clock, CheckCircle, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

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

export default function DailyLiving() {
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
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/30 dark:to-amber-900/30 mb-4">
                            <Calendar className="w-5 h-5 text-orange-600" />
                            <span className="text-sm font-medium text-orange-700 dark:text-orange-300">Daily Support</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-600 bg-clip-text text-transparent">
                                Daily Living
                            </span>
                        </h1>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                            Manage your schedule with step-by-step guides and visual support
                        </p>
                    </motion.header>

                    <motion.div variants={itemVariants}>
                        <div className="grid md:grid-cols-4 gap-4 mb-8">
                            {[
                                { icon: Clock, label: 'Morning', time: '8:00 AM', color: 'from-yellow-400 to-orange-500' },
                                { icon: Calendar, label: 'Afternoon', time: '12:00 PM', color: 'from-orange-400 to-red-500' },
                                { icon: Calendar, label: 'Evening', time: '5:00 PM', color: 'from-purple-400 to-pink-500' },
                                { icon: Clock, label: 'Night', time: '8:30 PM', color: 'from-indigo-400 to-purple-500' }
                            ].map((period, idx) => (
                                <motion.div
                                    key={period.label}
                                    whileHover={{ scale: 1.03, y: -4 }}
                                    className="bg-white dark:bg-zinc-800 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-700 shadow-lg"
                                >
                                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${period.color} flex items-center justify-center mb-3`}>
                                        <period.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <h3 className="font-semibold text-zinc-900 dark:text-white">{period.label}</h3>
                                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{period.time}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 rounded-3xl p-8 border border-orange-200 dark:border-orange-800">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500">
                                    <CheckCircle className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Routine Manager</h2>
                                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Step-by-step guides for daily activities</p>
                                </div>
                            </div>
                            <RoutineManager />
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-4">
                        {[
                            { title: 'Build Habits', desc: 'Create lasting routines', icon: '🌱', color: 'bg-green-100 dark:bg-green-900/30' },
                            { title: 'Track Progress', desc: 'See your achievements', icon: '📊', color: 'bg-blue-100 dark:bg-blue-900/30' },
                            { title: 'Earn Rewards', desc: 'Points and badges', icon: '🏆', color: 'bg-amber-100 dark:bg-amber-900/30' }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.02, y: -4 }}
                                className={`${feature.color} rounded-2xl p-6 border border-zinc-200 dark:border-zinc-700`}
                            >
                                <span className="text-3xl mb-3 block">{feature.icon}</span>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{feature.title}</h3>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div 
                        variants={itemVariants}
                        className="bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-3xl p-8 text-white"
                    >
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="p-4 rounded-2xl bg-white/20 backdrop-blur">
                                    <Sparkles className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold">Personalized Routines</h3>
                                    <p className="text-white/80">Get AI-powered routine recommendations based on your goals</p>
                                </div>
                            </div>
                            <Link to="/dashboard">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-6 py-3 bg-white text-violet-600 rounded-xl font-semibold shadow-lg"
                                >
                                    View Dashboard
                                    <ArrowRight className="w-5 h-5" />
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );
}

