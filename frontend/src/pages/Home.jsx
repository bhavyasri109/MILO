import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
    Sparkles, 
    MessageSquare, 
    Users, 
    Calendar, 
    BarChart2,
    Brain,
    Heart,
    Shield,
    ArrowRight,
    Clock,
    TrendingUp,
    Lightbulb
} from 'lucide-react';

const features = [
    {
        path: '/autism-support',
        icon: Brain,
        title: 'Aurai AI Support',
        description: 'Social practice, daily routines, and step-by-step guidance',
        gradient: 'from-indigo-500 to-violet-500',
        bgGradient: 'from-indigo-50 to-violet-50 dark:from-indigo-950/30 dark:to-violet-950/30',
        featured: true
    },
    {
        path: '/communication',
        icon: MessageSquare,
        title: 'Communication',
        description: 'AAC communication board with gaming mode',
        gradient: 'from-blue-500 to-cyan-500',
        bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30'
    },
    {
        path: '/dashboard',
        icon: BarChart2,
        title: 'Dashboard',
        description: 'Track progress, routines, achievements, and all activities',
        gradient: 'from-pink-500 to-rose-500',
        bgGradient: 'from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30'
    }
];

const quickStats = [
    { icon: Clock, label: 'Streak', value: '7 days', color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
    { icon: TrendingUp, label: 'Tasks Done', value: '24', color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
    { icon: Lightbulb, label: 'New Skills', value: '5', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
];

const benefits = [
    { icon: Brain, title: 'AI-Powered Insights', desc: 'Smart analysis of your emotional patterns' },
    { icon: Heart, title: 'Personalized Support', desc: 'Adaptable to your unique needs' },
    { icon: Shield, title: 'Safe Environment', desc: 'Practice without pressure' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

export default function Home() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen"
        >
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                {/* Background Gradient Orbs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{ duration: 8, repeat: Infinity }}
                        className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-violet-400 to-fuchsia-400 rounded-full blur-3xl opacity-30"
                    />
                    <motion.div
                        animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
                        className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-30"
                    />
                </div>

                <div className="relative container mx-auto px-4 py-20 md:py-32">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-center max-w-4xl mx-auto"
                    >
                        {/* Badge */}
                        <motion.div
                            variants={itemVariants}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-sm font-medium mb-8"
                        >
                            <Sparkles size={16} />
                            <span>Your AI Companion for Growth</span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl md:text-7xl font-bold mb-6"
                        >
                            <span className="bg-gradient-to-r from-zinc-900 via-violet-700 to-fuchsia-700 bg-clip-text text-transparent dark:from-white dark:via-violet-300 dark:to-fuchsia-300">
                                Welcome to
                            </span>
                            <br />
                            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 bg-clip-text text-transparent animate-gradient bg-300%">
                                Aura-ai-support
                            </span>
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            variants={itemVariants}
                            className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed"
                        >
                            Your personalized AI assistant designed to support emotional growth, 
                            communication skills, and daily independence.
                        </motion.p>

                        {/* Quick Stats */}
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap justify-center gap-6 mb-12"
                        >
                            {quickStats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white dark:bg-zinc-800 shadow-lg shadow-zinc-200/50 dark:shadow-none border border-zinc-200 dark:border-zinc-700"
                                >
                                    <div className={`p-2 rounded-xl ${stat.bg}`}>
                                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stat.value}</p>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">{stat.label}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap justify-center gap-4"
                        >
                            <Link to="/autism-support">
                                <motion.button
                                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(139, 92, 246, 0.3)" }}
                                    whileTap={{ scale: 0.95 }}
                                    className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-2xl font-semibold text-lg shadow-xl shadow-violet-500/20"
                                >
                                    <Sparkles className="w-5 h-5" />
                                    Try Aura ai support
                                    <motion.span
                                        whileHover={{ x: 5 }}
                                        transition={{ type: "spring", stiffness: 400 }}
                                    >
                                        <ArrowRight className="w-5 h-5" />
                                    </motion.span>
                                </motion.button>
                            </Link>
                            <Link to="/communication">
                                <motion.button
                                    whileHover={{ scale: 1.05, backgroundColor: "rgba(139, 92, 246, 0.1)" }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-2xl font-semibold text-lg border-2 border-zinc-200 dark:border-zinc-700 hover:border-violet-500 dark:hover:border-violet-500 transition-colors"
                                >
                                    <MessageSquare className="w-5 h-5" />
                                    Start Communicating
                                </motion.button>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
                            Explore All Features
                        </h2>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                            Everything you need to grow, learn, and thrive - all in one place
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            
                            return (
                                <motion.div
                                    key={feature.path}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Link to={feature.path}>
                                        <motion.div
                                            whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
                                            className={`relative p-6 rounded-2xl bg-gradient-to-br ${feature.bgGradient} border border-zinc-200/50 dark:border-zinc-800/50 h-full group cursor-pointer overflow-hidden`}
                                        >
                                            {/* Background Glow */}
                                            <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                                            
                                            {/* Icon */}
                                            <motion.div
                                                whileHover={{ rotate: 10, scale: 1.1 }}
                                                transition={{ type: "spring", stiffness: 400 }}
                                                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg`}
                                            >
                                                <Icon className="w-7 h-7 text-white" />
                                            </motion.div>

                                            {/* Content */}
                                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                                                {feature.title}
                                            </h3>
                                            <p className="text-zinc-600 dark:text-zinc-400">
                                                {feature.description}
                                            </p>

                                            {/* Arrow Indicator */}
                                            <motion.div
                                                initial={{ opacity: 0, x: -10 }}
                                                whileHover={{ opacity: 1, x: 0 }}
                                                className="absolute top-6 right-6"
                                            >
                                                <ArrowRight className={`w-5 h-5 text-${feature.gradient.split(' ')[1].replace('to-', '')}`} />
                                            </motion.div>
                                        </motion.div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 bg-gradient-to-b from-transparent via-violet-50/50 to-transparent dark:via-violet-950/20">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
                            Why Mentis?
                        </h2>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                            Designed with care for neurodiverse individuals
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;
                            
                            return (
                                <motion.div
                                    key={benefit.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    className="text-center"
                                >
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-violet-100 to-fuchsia-100 dark:from-violet-900/50 dark:to-fuchsia-900/50 flex items-center justify-center"
                                    >
                                        <Icon className="w-8 h-8 text-violet-600 dark:text-violet-400" />
                                    </motion.div>
                                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-zinc-600 dark:text-zinc-400">
                                        {benefit.desc}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 to-fuchsia-600 p-12 md:p-20 text-center"
                    >
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute inset-0" style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                            }} />
                        </div>

                        <div className="relative">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Ready to Start Your Journey?
                            </h2>
                            <p className="text-xl text-white/80 mb-8 max-w-xl mx-auto">
                                Join thousands of users who are growing with Mentis every day
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 bg-white text-violet-600 rounded-2xl font-semibold text-lg shadow-lg"
                            >
                                Get Started Now
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </motion.div>
    );
}

