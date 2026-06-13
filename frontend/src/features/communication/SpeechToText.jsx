import { Mic, MicOff, AlertCircle } from 'lucide-react';
import useSpeechRecognition from '../../hooks/useSpeechRecognition';

export default function SpeechToText() {
    const { text, isListening, error, startListening, stopListening, hasSupport } = useSpeechRecognition();

    if (!hasSupport) {
        return (
            <div className="p-4 border border-destructive/50 bg-destructive/10 rounded-lg flex items-center gap-2 text-destructive">
                <AlertCircle className="w-5 h-5" />
                <span>Your browser does not support speech recognition. Try Chrome or Edge.</span>
            </div>
        )
    }

    return (
        <div className="bg-card border rounded-xl p-6 shadow-sm w-full max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Speech Assistant</h2>
                <button
                    onClick={isListening ? stopListening : startListening}
                    className={`p-3 rounded-full transition-colors ${isListening
                            ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                            : 'bg-primary text-primary-foreground hover:bg-primary/90'
                        }`}
                    aria-label={isListening ? "Stop listening" : "Start listening"}
                >
                    {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
            </div>

            <div className={`min-h-[150px] p-4 rounded-lg bg-muted/50 border ${isListening ? 'border-primary/50 animate-pulse' : 'border-transparent'}`}>
                {text ? (
                    <p className="text-lg leading-relaxed">{text}</p>
                ) : (
                    <p className="text-muted-foreground italic">
                        {isListening ? "Listening..." : "Tap the microphone to start speaking."}
                    </p>
                )}
            </div>

            {error && (
                <div className="mt-4 text-sm text-destructive flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>Error: {error}</span>
                </div>
            )}
        </div>
    );
}
