import { useState, useRef, useEffect } from 'react';
import { Send, User, Bot } from 'lucide-react';

const scenarios = [
    {
        id: 'coffee',
        title: 'Ordering Coffee',
        description: 'Practice ordering a drink at a cafe.',
        initialMessage: "Hi there! Welcome to The Daily Grind. What can I get for you today?"
    },
    {
        id: 'greeting',
        title: 'Meeting a New Friend',
        description: 'Practice introducing yourself to someone new.',
        initialMessage: "Hi! I don't think we've met before. I'm Alex."
    },
    {
        id: 'help',
        title: 'Asking for Help',
        description: 'Practice asking a store employee for assistance.',
        initialMessage: "Hello! Did you need help finding anything in particular?"
    }
];

export default function ChatInterface() {
    const [activeScenario, setActiveScenario] = useState(scenarios[0]);
    const [messages, setMessages] = useState([
        { id: 1, text: scenarios[0].initialMessage, sender: 'bot' }
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleScenarioChange = (scenario) => {
        setActiveScenario(scenario);
        setMessages([{ id: 1, text: scenario.initialMessage, sender: 'bot' }]);
        setInputText('');
    };

    const handleSendMessage = () => {
        if (!inputText.trim()) return;

        const newMessage = { id: Date.now(), text: inputText, sender: 'user' };
        setMessages(prev => [...prev, newMessage]);
        setInputText('');
        setIsTyping(true);

        // Simulate bot response
        setTimeout(() => {
            const botResponses = [
                "That sounds great!",
                "Could you tell me more?",
                "I understand.",
                "That's interesting!",
                "Sure thing.",
                "Here you go.",
                "Nice to meet you!"
            ];
            const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];

            setMessages(prev => [...prev, { id: Date.now() + 1, text: randomResponse, sender: 'bot' }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-[600px] border rounded-xl overflow-hidden bg-card shadow-sm">
            <div className="p-4 border-b bg-muted/30 flex justify-between items-center">
                <div>
                    <h2 className="font-semibold">{activeScenario.title}</h2>
                    <p className="text-xs text-muted-foreground">{activeScenario.description}</p>
                </div>
                <select
                    className="text-sm p-2 rounded border bg-background"
                    value={activeScenario.id}
                    onChange={(e) => handleScenarioChange(scenarios.find(s => s.id === e.target.value))}
                >
                    {scenarios.map(s => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                </select>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/10">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex items-start gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                        <div className={`p-2 rounded-full ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                            {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                        </div>
                        <div
                            className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user'
                                    ? 'bg-primary text-primary-foreground rounded-tr-none'
                                    : 'bg-secondary text-secondary-foreground rounded-tl-none'
                                }`}
                        >
                            <p className="text-sm">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex items-start gap-2">
                        <div className="p-2 rounded-full bg-secondary">
                            <Bot className="w-4 h-4" />
                        </div>
                        <div className="bg-secondary text-secondary-foreground p-3 rounded-2xl rounded-tl-none">
                            <div className="flex gap-1">
                                <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce delay-75"></span>
                                <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce delay-150"></span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t bg-background">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type your response..."
                        className="flex-1 p-2 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={!inputText.trim()}
                        className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
