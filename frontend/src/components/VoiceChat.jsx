import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Send, Volume2, User, Bot, Sparkles, Heart, Zap } from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const messageVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 }
};

const VoiceChat = ({ detectedEmotion }) => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: "Hi there! 👋 I'm your Aura AI assistant. How are you feeling today?", mood: 'neutral' }
    ]);
    const [input, setInput] = useState("");
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const recognitionRef = useRef(null);
    const synthRef = useRef(window.speechSynthesis);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const recognition = new window.webkitSpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onstart = () => setIsListening(true);
            recognition.onend = () => setIsListening(false);
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setInput(transcript);
                handleSend(transcript);
            };

            recognitionRef.current = recognition;
        }
    }, []);

    const handleSend = async (text = input) => {
        if (!text.trim()) return;

        const userMsg = { role: 'user', content: text };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        try {
            const response = await fetch('http://localhost:8000/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text })
            });

            const data = await response.json();
            const botMsg = {
                role: 'assistant',
                content: data.response,
                mood: data.mood
            };

            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
            speak(data.response);

        } catch (error) {
            console.error("Chat error:", error);
            setIsTyping(false);
            setMessages(prev => [...prev, { 
                role: 'assistant', 
                content: "I'm having trouble connecting right now. Please try again!",
                mood: 'neutral'
            }]);
        }
    };

    const speak = (text) => {
        if (synthRef.current) {
            setIsSpeaking(true);
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.onend = () => setIsSpeaking(false);
            utterance.onerror = () => setIsSpeaking(false);
            synthRef.current.speak(utterance);
        }
    };

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
        } else {
            recognitionRef.current?.start();
        }
    };

    const getMoodColor = (mood) => {
        const colors = {
            happy: 'from-yellow-400 to-orange-500',
            sad: 'from-blue-400 to-indigo-500',
            angry: 'from-red-400 to-rose-500',
            curious: 'from-purple-400 to-violet-500',
            normal: 'from-zinc-400 to-zinc-500'
        };
        return colors[mood] || colors.normal;
    };

    return (
        <div className="flex flex-col h-[550px] bg-white dark:bg-zinc-900 rounded-2xl shadow-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
            {/* Header */}
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-gradient-to-r from-violet-50 to-fuchsia-50 dark:from-violet-900/20 dark:to-fuchsia-900/20">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <motion.div
                            animate={isSpeaking ? { scale: [1, 1.1, 1] } : {}}
                            transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
                            className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center"
                        >
                            <Bot className="w-5 h-5 text-white" />
                        </motion.div>
                        <div>
                            <h2 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                                Aura Assistant
                                <motion.span
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="w-2 h-2 rounded-full bg-green-500"
                                />
                            </h2>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                {isSpeaking ? 'Speaking...' : 'Ready to help'}
                            </p>
                        </div>
                    </div>
                    
                    {detectedEmotion && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${getMoodColor(detectedEmotion)} text-white text-xs font-medium flex items-center gap-1.5`}
                        >
                            <Heart className="w-3 h-3 fill-current" />
                            Sensing: {detectedEmotion}
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50 dark:bg-zinc-950/50">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {messages.map((msg, idx) => (
                        <motion.div
                            key={idx}
                            variants={messageVariants}
                            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            {msg.role === 'assistant' && (
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shrink-0 mt-1">
                                    <Bot className="w-4 h-4 text-white" />
                                </div>
                            )}
                            <div className={`max-w-[75%] ${msg.role === 'user' ? 'order-1' : 'order-0'}`}>
                                <div className={`p-4 rounded-2xl ${
                                    msg.role === 'user'
                                        ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-tr-sm'
                                        : 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-tl-sm shadow-lg border border-zinc-200 dark:border-zinc-700'
                                }`}>
                                    <p className="text-sm leading-relaxed">{msg.content}</p>
                                </div>
                                <div className={`flex items-center gap-1 mt-1 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <span className="text-xs text-zinc-400">{msg.role === 'user' ? 'You' : 'Aura'}</span>
                                </div>
                            </div>
                            {msg.role === 'user' && (
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shrink-0 mt-1">
                                    <User className="w-4 h-4 text-white" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>

                {/* Typing Indicator */}
                <AnimatePresence>
                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="flex gap-3"
                        >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shrink-0">
                                <Bot className="w-4 h-4 text-white" />
                            </div>
                            <div className="bg-white dark:bg-zinc-800 p-4 rounded-2xl rounded-tl-sm shadow-lg border border-zinc-200 dark:border-zinc-700">
                                <div className="flex gap-1">
                                    <motion.span
                                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                                        className="w-2 h-2 rounded-full bg-violet-500"
                                    />
                                    <motion.span
                                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                                        className="w-2 h-2 rounded-full bg-violet-500"
                                    />
                                    <motion.span
                                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                                        className="w-2 h-2 rounded-full bg-violet-500"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                <div className="flex gap-3">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={toggleListening}
                        className={`p-3 rounded-full transition-all ${
                            isListening 
                                ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white animate-pulse' 
                                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                        }`}
                    >
                        <Mic className="w-5 h-5" />
                    </motion.button>
                    
                    <div className="flex-1 relative">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type your message..."
                            className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-full px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-violet-500 text-zinc-900 dark:text-white placeholder:text-zinc-400"
                        />
                        {input && (
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-zinc-400">
                                {input.length}
                            </span>
                        )}
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSend()}
                        disabled={!input.trim() || isTyping}
                        className="p-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-full hover:shadow-lg hover:shadow-violet-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <Send className="w-5 h-5" />
                    </motion.button>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                    {['How are you?', 'Tell me a joke', 'I feel happy', 'Help me relax'].map((quick, idx) => (
                        <motion.button
                            key={idx}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleSend(quick)}
                            className="px-3 py-1.5 text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-full hover:bg-violet-100 dark:hover:bg-violet-900/30 hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap"
                        >
                            {quick}
                        </motion.button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VoiceChat;

