import { motion } from 'framer-motion';
import ChatInterface from '../features/social/ChatInterface';
import EmotionSimulator from '../features/social/EmotionSimulator';
import { Users, MessageCircle, Smile, Sparkles, ArrowRight } from 'lucide-react';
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

export default function SocialTraining() {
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
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 mb-4">
                            <Users className="w-5 h-5 text-emerald-600" />
                            <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">Social Skills Development</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
                                Social Skills Training
                            </span>
                        </h1>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                            Practice social interactions and emotion recognition in a safe, supportive environment
                        </p>
                    </motion.header>

                    <motion.div variants={itemVariants} className="mb-8">
                        <div className="grid md:grid-cols-3 gap-4">
                            {[
                                { icon: MessageCircle, title: 'Practice Conversations', desc: 'Role-play common social scenarios', color: 'from-blue-500 to-cyan-500' },
                                { icon: Smile, title: 'Emotion Recognition', desc: 'Learn to read facial expressions', color: 'from-amber-500 to-orange-500' },
                                { icon: Sparkles, title: 'AI Feedback', desc: 'Get real-time guidance', color: 'from-violet-500 to-purple-500' }
                            ].map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.02, y: -4 }}
                                    className="bg-white dark:bg-zinc-800 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-700 shadow-lg"
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                                        <feature.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">{feature.title}</h3>
                                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <div className="grid lg:grid-cols-2 gap-8">
                            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 rounded-3xl p-8 border border-emerald-200 dark:border-emerald-800">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500">
                                        <MessageCircle className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Practice Conversations</h2>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Interactive role-play scenarios</p>
                                    </div>
                                </div>
                                <ChatInterface />
                            </div>

                            <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 rounded-3xl p-8 border border-amber-200 dark:border-amber-800">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500">
                                        <Smile className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Emotion Coach</h2>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Practice reading expressions</p>
                                    </div>
                                </div>
                                <EmotionSimulator />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        variants={itemVariants}
                        className="bg-zinc-900 dark:bg-zinc-950 rounded-3xl p-8 text-white"
                    >
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                                    <Sparkles className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold">Ready for Real Conversations?</h3>
                                    <p className="text-zinc-400">Practice with real people in supervised environments</p>
                                </div>
                            </div>
                            <Link to="/aura">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-xl font-semibold"
                                >
                                    Try Aura AI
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

