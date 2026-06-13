import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Brain, MessageSquare, Calendar, Lightbulb, BookOpen,
    CheckCircle, Clock, Volume2, VolumeX, Smile, Info,
    PlayCircle, ChevronRight, ArrowLeft, HelpCircle, Sparkles, BarChart3
} from 'lucide-react';

export default function personalSupport() {
    const [activeTab, setActiveTab] = useState('social');
    const [scenarios, setScenarios] = useState([]);
    const [routines, setRoutines] = useState([]);
    const [selectedScenario, setSelectedScenario] = useState(null);
    const [selectedRoutine, setSelectedRoutine] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [voiceCommands, setVoiceCommands] = useState([]);
    const [teachingTips, setTeachingTips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [routineStartTime, setRoutineStartTime] = useState(null);
    const [completedSteps, setCompletedSteps] = useState([]);
    const [showCompletionMessage, setShowCompletionMessage] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            // Load social practice scenarios
            const scenariosRes = await fetch('http://localhost:8000/api/social-practice/scenarios');
            const scenariosData = await scenariosRes.json();
            setScenarios(scenariosData.scenarios || []);

            // Load routines
            const routinesRes = await fetch('http://localhost:8000/api/routines');
            const routinesData = await routinesRes.json();
            setRoutines(routinesData.routines || []);

            // Load voice commands
            const commandsRes = await fetch('http://localhost:8000/api/voice-commands');
            const commandsData = await commandsRes.json();
            setVoiceCommands(commandsData.categories || []);

            // Load teaching tips
            const tipsRes = await fetch('http://localhost:8000/api/life-skills/teaching-tips');
            const tipsData = await tipsRes.json();
            setTeachingTips(tipsData.tips || []);

            setLoading(false);
        } catch (error) {
            console.error('Failed to load data:', error);
            setLoading(false);
        }
    };

    const tabs = [
        { id: 'social', label: 'Social Practice', icon: MessageSquare, color: 'violet' },
        { id: 'routines', label: 'Daily Routines', icon: Calendar, color: 'blue' },
        { id: 'voice', label: 'Voice Commands', icon: Volume2, color: 'green' },
        { id: 'tips', label: 'Helpful Tips', icon: Lightbulb, color: 'yellow' }
    ];

    const handleScenarioSelect = (scenario) => {
        setSelectedScenario(scenario);
        setCurrentStep(0);
    };

    const handleRoutineSelect = (routine) => {
        setSelectedRoutine(routine);
        setCurrentStep(0);
        setRoutineStartTime(Date.now());
        setCompletedSteps([]);
        setShowCompletionMessage(false);
    };

    const saveRoutineCompletion = async (completed) => {
        if (!selectedRoutine || !routineStartTime) return;

        const timeTaken = Math.floor((Date.now() - routineStartTime) / 1000); // seconds

        try {
            await fetch('http://localhost:8000/api/routines/complete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    routine_id: selectedRoutine.id,
                    routine_name: selectedRoutine.name,
                    steps_completed: completedSteps.length,
                    total_steps: selectedRoutine.steps.length,
                    completed,
                    time_taken: timeTaken
                })
            });
        } catch (error) {
            console.error('Failed to save routine completion:', error);
        }
    };

    const nextStep = () => {
        if (selectedScenario && currentStep < selectedScenario.steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else if (selectedRoutine && currentStep < selectedRoutine.steps.length - 1) {
            // Mark current step as completed
            if (!completedSteps.includes(currentStep)) {
                setCompletedSteps([...completedSteps, currentStep]);
            }
            setCurrentStep(currentStep + 1);
            
            // Check if this was the last step
            if (currentStep === selectedRoutine.steps.length - 2) {
                // Completing the last step
                const allSteps = [...completedSteps, currentStep, currentStep + 1];
                setCompletedSteps(allSteps);
                setShowCompletionMessage(true);
                saveRoutineCompletion(true);
            }
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const speakText = (text) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.8; // Slower speech for clarity
            utterance.pitch = 1.0;
            utterance.volume = 0.7;
            speechSynthesis.speak(utterance);
        }
    };

    const TabButton = ({ tab }) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        const colorClasses = {
            violet: 'from-violet-500 to-fuchsia-500',
            blue: 'from-blue-500 to-cyan-500',
            green: 'from-green-500 to-emerald-500',
            yellow: 'from-yellow-500 to-orange-500'
        };

        return (
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-3 rounded-xl font-medium transition-all ${
                    isActive
                        ? 'text-white shadow-lg'
                        : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
            >
                {isActive && (
                    <motion.div
                        layoutId="activeTab"
                        className={`absolute inset-0 bg-gradient-to-r ${colorClasses[tab.color]} rounded-xl`}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                )}
                <span className="relative flex items-center gap-2">
                    <Icon className="w-5 h-5" />
                    {tab.label}
                </span>
            </motion.button>
        );
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <Brain className="w-12 h-12 text-violet-500 mx-auto mb-4 animate-pulse" />
                    <p className="text-zinc-600 dark:text-zinc-400">Loading support features...</p>
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen pb-20"
        >
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                {/* Header */}
                <motion.div className="text-center mb-8">
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-violet-100 to-fuchsia-100 dark:from-violet-900/30 dark:to-fuchsia-900/30 mb-4">
                        <Brain className="w-5 h-5 text-violet-600" />
                        <span className="text-sm font-medium text-violet-700 dark:text-violet-300">Aurai AI Support System</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 bg-clip-text text-transparent">
                            Learning & Practice
                        </span>
                    </h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                        Step-by-step guidance for communication, daily routines, and social skills
                    </p>
                </motion.div>

                {/* Tabs */}
                <div className="flex flex-wrap gap-2 mb-8 justify-center">
                    {tabs.map(tab => (
                        <TabButton key={tab.id} tab={tab} />
                    ))}
                </div>

                {/* Social Practice */}
                {activeTab === 'social' && (
                    <AnimatePresence mode="wait">
                        {!selectedScenario ? (
                            <motion.div
                                key="scenarios-list"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
                            >
                                {scenarios.map((scenario, index) => (
                                    <motion.div
                                        key={scenario.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        whileHover={{ scale: 1.02, y: -4 }}
                                        onClick={() => handleScenarioSelect(scenario)}
                                        className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 cursor-pointer hover:shadow-xl transition-all group"
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <MessageSquare className="w-8 h-8 text-violet-500 group-hover:scale-110 transition-transform" />
                                            <ChevronRight className="w-5 h-5 text-zinc-400 group-hover:text-violet-500 transition-colors" />
                                        </div>
                                        <h3 className="font-semibold text-lg mb-2 text-zinc-900 dark:text-white">
                                            {scenario.title}
                                        </h3>
                                        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                                            {scenario.question}
                                        </p>
                                        <div className="flex items-center gap-2 text-xs text-violet-600 dark:text-violet-400">
                                            <BookOpen className="w-4 h-4" />
                                            <span>{scenario.steps.length} steps</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="scenario-detail"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="max-w-3xl mx-auto"
                            >
                                <button
                                    onClick={() => setSelectedScenario(null)}
                                    className="flex items-center gap-2 text-violet-600 dark:text-violet-400 mb-6 hover:gap-3 transition-all"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                    Back to scenarios
                                </button>

                                <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
                                            {selectedScenario.title}
                                        </h2>
                                        <button
                                            onClick={() => speakText(selectedScenario.steps[currentStep])}
                                            className="p-3 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-600 hover:scale-110 transition-transform"
                                        >
                                            <Volume2 className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="mb-8">
                                        <p className="text-xl text-zinc-700 dark:text-zinc-300 mb-6">
                                            {selectedScenario.question}
                                        </p>

                                        <div className="relative">
                                            <AnimatePresence mode="wait">
                                                <motion.div
                                                    key={currentStep}
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -20 }}
                                                    className="bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-950/30 dark:to-fuchsia-950/30 rounded-2xl p-8 border-2 border-violet-200 dark:border-violet-800"
                                                >
                                                    <div className="flex items-start gap-4">
                                                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-violet-500 text-white flex items-center justify-center font-bold text-lg">
                                                            {currentStep + 1}
                                                        </div>
                                                        <p className="text-lg font-medium text-zinc-900 dark:text-white pt-2">
                                                            {selectedScenario.steps[currentStep]}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            </AnimatePresence>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="text-sm text-zinc-500">
                                            Step {currentStep + 1} of {selectedScenario.steps.length}
                                        </div>
                                        <div className="flex gap-3">
                                            <button
                                                onClick={prevStep}
                                                disabled={currentStep === 0}
                                                className="px-6 py-3 rounded-xl font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                                            >
                                                Previous
                                            </button>
                                            <button
                                                onClick={nextStep}
                                                disabled={currentStep === selectedScenario.steps.length - 1}
                                                className="px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                                            >
                                                Next Step
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}

                {/* Daily Routines */}
                {activeTab === 'routines' && (
                    <AnimatePresence mode="wait">
                        {!selectedRoutine ? (
                            <motion.div
                                key="routines-list"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-6"
                            >
                                {/* Beginner Routines */}
                                <div>
                                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                                        <span className="px-3 py-1 rounded-full text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
                                            Beginner
                                        </span>
                                        Daily Living Routines
                                    </h3>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {routines.filter(r => r.difficulty === 'beginner').map((routine, index) => (
                                            <motion.div
                                                key={routine.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                whileHover={{ scale: 1.02 }}
                                                onClick={() => handleRoutineSelect(routine)}
                                                className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 cursor-pointer hover:shadow-xl transition-all group"
                                            >
                                                <div className="flex items-start justify-between mb-4">
                                                    <Calendar className="w-8 h-8 text-blue-500 group-hover:scale-110 transition-transform" />
                                                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                                                        {routine.steps.length} steps
                                                    </span>
                                                </div>
                                                <h3 className="font-semibold text-xl mb-3 text-zinc-900 dark:text-white">
                                                    {routine.name}
                                                </h3>
                                                <div className="space-y-2">
                                                    {routine.steps.slice(0, 3).map((step, i) => (
                                                        <div key={i} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                                            <CheckCircle className="w-4 h-4 text-blue-500" />
                                                            {step}
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="mt-4 flex items-center gap-2 text-blue-600 dark:text-blue-400 text-sm font-medium">
                                                    <PlayCircle className="w-4 h-4" />
                                                    Start Routine
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Intermediate Life Skills */}
                                <div>
                                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                                        <span className="px-3 py-1 rounded-full text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300">
                                            Intermediate
                                        </span>
                                        Life Skills Practice
                                    </h3>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {routines.filter(r => r.difficulty === 'intermediate').map((routine, index) => (
                                            <motion.div
                                                key={routine.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                whileHover={{ scale: 1.02 }}
                                                onClick={() => handleRoutineSelect(routine)}
                                                className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 cursor-pointer hover:shadow-xl transition-all group"
                                            >
                                                <div className="flex items-start justify-between mb-4">
                                                    <Calendar className="w-8 h-8 text-yellow-500 group-hover:scale-110 transition-transform" />
                                                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300">
                                                        {routine.steps.length} steps
                                                    </span>
                                                </div>
                                                <h3 className="font-semibold text-xl mb-3 text-zinc-900 dark:text-white">
                                                    {routine.name}
                                                </h3>
                                                <div className="space-y-2">
                                                    {routine.steps.slice(0, 3).map((step, i) => (
                                                        <div key={i} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                                            <CheckCircle className="w-4 h-4 text-yellow-500" />
                                                            {step}
                                                        </div>
                                                    ))}
                                                    {routine.steps.length > 3 && (
                                                        <div className="text-xs text-zinc-500 dark:text-zinc-500 ml-6">
                                                            +{routine.steps.length - 3} more steps...
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="mt-4 flex items-center gap-2 text-yellow-600 dark:text-yellow-400 text-sm font-medium">
                                                    <PlayCircle className="w-4 h-4" />
                                                    Start Routine
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Advanced Life Skills */}
                                {routines.filter(r => r.difficulty === 'advanced').length > 0 && (
                                    <div>
                                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                                            <span className="px-3 py-1 rounded-full text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300">
                                                Advanced
                                            </span>
                                            Independence Skills
                                        </h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            {routines.filter(r => r.difficulty === 'advanced').map((routine, index) => (
                                                <motion.div
                                                    key={routine.id}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: index * 0.1 }}
                                                    whileHover={{ scale: 1.02 }}
                                                    onClick={() => handleRoutineSelect(routine)}
                                                    className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 cursor-pointer hover:shadow-xl transition-all group"
                                                >
                                                    <div className="flex items-start justify-between mb-4">
                                                        <Calendar className="w-8 h-8 text-orange-500 group-hover:scale-110 transition-transform" />
                                                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300">
                                                            {routine.steps.length} steps
                                                        </span>
                                                    </div>
                                                    <h3 className="font-semibold text-xl mb-3 text-zinc-900 dark:text-white">
                                                        {routine.name}
                                                    </h3>
                                                    <div className="space-y-2">
                                                        {routine.steps.slice(0, 3).map((step, i) => (
                                                            <div key={i} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                                                <CheckCircle className="w-4 h-4 text-orange-500" />
                                                                {step}
                                                            </div>
                                                        ))}
                                                        {routine.steps.length > 3 && (
                                                            <div className="text-xs text-zinc-500 dark:text-zinc-500 ml-6">
                                                                +{routine.steps.length - 3} more steps...
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="mt-4 flex items-center gap-2 text-orange-600 dark:text-orange-400 text-sm font-medium">
                                                        <PlayCircle className="w-4 h-4" />
                                                        Start Routine
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="routine-detail"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="max-w-3xl mx-auto"
                            >
                                <button
                                    onClick={() => setSelectedRoutine(null)}
                                    className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-6 hover:gap-3 transition-all"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                    Back to routines
                                </button>

                                <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800">
                                    <div className="flex items-center justify-between mb-8">
                                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
                                            {selectedRoutine.name}
                                        </h2>
                                        <button
                                            onClick={() => speakText(selectedRoutine.steps[currentStep])}
                                            className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 hover:scale-110 transition-transform"
                                        >
                                            <Volume2 className="w-5 h-5" />
                                        </button>
                                    </div>

                                    {/* Completion Message */}
                                    {showCompletionMessage && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-2xl p-6 border-2 border-green-300 dark:border-green-700 text-center"
                                        >
                                            <CheckCircle className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-3" />
                                            <h3 className="text-2xl font-bold text-green-700 dark:text-green-300 mb-2">
                                                Routine Completed! 🎉
                                            </h3>
                                            <p className="text-green-600 dark:text-green-400">
                                                Great job completing {selectedRoutine.name}!
                                            </p>
                                            <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                                                Time taken: {Math.floor((Date.now() - routineStartTime) / 1000 / 60)} minutes
                                            </p>
                                        </motion.div>
                                    )}

                                    <div className="space-y-4 mb-8">
                                        {selectedRoutine.steps.map((step, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                                                    index === currentStep
                                                        ? 'bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border-2 border-blue-300 dark:border-blue-700 scale-105'
                                                        : completedSteps.includes(index) || index < currentStep
                                                        ? 'bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800'
                                                        : 'bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700'
                                                }`}
                                            >
                                                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                                                    index === currentStep
                                                        ? 'bg-blue-500 text-white'
                                                        : completedSteps.includes(index) || index < currentStep
                                                        ? 'bg-green-500 text-white'
                                                        : 'bg-zinc-300 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-400'
                                                }`}>
                                                    {completedSteps.includes(index) || index < currentStep ? <CheckCircle className="w-5 h-5" /> : index + 1}
                                                </div>
                                                <p className={`font-medium ${
                                                    index === currentStep
                                                        ? 'text-zinc-900 dark:text-white text-lg'
                                                        : 'text-zinc-700 dark:text-zinc-300'
                                                }`}>
                                                    {step}
                                                </p>
                                            </motion.div>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="text-sm text-zinc-500">
                                            Step {currentStep + 1} of {selectedRoutine.steps.length}
                                            {completedSteps.length > 0 && (
                                                <span className="ml-2 text-green-600 dark:text-green-400">
                                                    • {completedSteps.length} completed
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex gap-3">
                                            <button
                                                onClick={prevStep}
                                                disabled={currentStep === 0}
                                                className="px-6 py-3 rounded-xl font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                                            >
                                                Previous
                                            </button>
                                            {!showCompletionMessage ? (
                                                <button
                                                    onClick={nextStep}
                                                    disabled={currentStep === selectedRoutine.steps.length - 1}
                                                    className="px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-blue-500 to-cyan-500 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                                                >
                                                    {currentStep === selectedRoutine.steps.length - 1 ? 'Complete!' : 'Mark Complete'}
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => setSelectedRoutine(null)}
                                                    className="px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg transition-all"
                                                >
                                                    Done
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}

                {/* Voice Commands */}
                {activeTab === 'voice' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto space-y-6"
                    >
                        {voiceCommands.map((category, index) => (
                            <motion.div
                                key={category.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800"
                            >
                                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-zinc-900 dark:text-white">
                                    <Volume2 className="w-5 h-5 text-green-500" />
                                    {category.name}
                                </h3>
                                <div className="grid md:grid-cols-2 gap-3">
                                    {category.commands.map((command, i) => (
                                        <div
                                            key={i}
                                            className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700"
                                        >
                                            <Sparkles className="w-4 h-4 text-green-500 flex-shrink-0" />
                                            <span className="text-sm font-mono text-zinc-700 dark:text-zinc-300">{command}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                        
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-2xl p-6 border-2 border-green-200 dark:border-green-800">
                            <div className="flex items-start gap-3">
                                <Info className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                                        How to Use Voice Commands
                                    </h4>
                                    <p className="text-sm text-green-800 dark:text-green-200">
                                        Simply say "Hey Aura" followed by any command. The system uses voice emotion detection
                                        to adapt responses. Speak clearly and naturally. You can ask the assistant to speak
                                        slower or faster anytime.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Helpful Tips - Evidence-Based Teaching Methods */}
                {activeTab === 'tips' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-6xl mx-auto space-y-8"
                    >
                        {/* Teaching Methodology Header */}
                        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/30 dark:to-orange-950/30 rounded-3xl p-8 border-2 border-yellow-200 dark:border-yellow-800">
                            <div className="flex items-center gap-3 mb-4">
                                <Lightbulb className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
                                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                                    Evidence-Based Teaching Methods
                                </h2>
                            </div>
                            <p className="text-zinc-700 dark:text-zinc-300 text-lg">
                                These strategies are based on proven approaches for teaching life skills effectively.
                                Use them to support learning at home, school, or in the community.
                            </p>
                        </div>

                        {/* Teaching Tips Grid */}
                        <div className="grid md:grid-cols-2 gap-6">
                            {teachingTips.map((tip, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ scale: 1.02 }}
                                    className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 hover:shadow-xl transition-all"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="text-4xl flex-shrink-0">{tip.icon}</div>
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-2">
                                                <h3 className="font-semibold text-lg text-zinc-900 dark:text-white">
                                                    {tip.title}
                                                </h3>
                                                <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300">
                                                    {tip.category}
                                                </span>
                                            </div>
                                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                                {tip.description}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Additional App-Specific Tips */}
                        <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-950/30 dark:to-fuchsia-950/30 rounded-3xl p-8 border border-violet-200 dark:border-violet-800">
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
                                <Sparkles className="w-6 h-6 text-violet-600" />
                                Using Aura.ai Effectively
                            </h3>
                            <div className="grid md:grid-cols-3 gap-4">
                                <div className="flex items-start gap-3">
                                    <MessageSquare className="w-5 h-5 text-violet-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-medium text-zinc-900 dark:text-white mb-1">Practice Daily</h4>
                                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                            Use social scenarios and routines every day to build habits
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Volume2 className="w-5 h-5 text-violet-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-medium text-zinc-900 dark:text-white mb-1">Use Audio Support</h4>
                                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                            Click the speaker icon to hear instructions spoken aloud
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <BarChart3 className="w-5 h-5 text-violet-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-medium text-zinc-900 dark:text-white mb-1">Track Progress</h4>
                                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                            Check the Dashboard to see improvement over time
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
