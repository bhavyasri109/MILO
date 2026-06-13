import { useState } from 'react';
import { Volume2, Square, Zap } from 'lucide-react';
import useTextToSpeech from '../../hooks/useTextToSpeech';

export default function TextToSpeech() {
    const [input, setInput] = useState('');
    const { 
        voices, 
        selectedVoice, 
        setSelectedVoice, 
        speak, 
        cancel, 
        isSpeaking,
        speechRate,
        setSpeechRate,
        pitch,
        setPitch
    } = useTextToSpeech();

    const handleSpeak = () => {
        speak(input);
    };

    // Voice type helpers
    const getVoiceType = (voice) => {
        if (!voice) return 'Unknown';
        const name = voice.name.toLowerCase();
        if (name.includes('female') || name.includes('woman') || name.includes('girl')) return 'Female';
        if (name.includes('male') || name.includes('man') || name.includes('boy')) return 'Male';
        if (name.includes('child')) return 'Child';
        return 'Standard';
    };

    const voicesByType = {
        'Female': voices.filter(v => getVoiceType(v) === 'Female'),
        'Male': voices.filter(v => getVoiceType(v) === 'Male'),
        'Child': voices.filter(v => getVoiceType(v) === 'Child'),
        'Standard': voices.filter(v => getVoiceType(v) === 'Standard'),
    };

    return (
        <div className="bg-card border rounded-xl p-6 shadow-sm w-full max-w-3xl mx-auto">
            <h2 className="text-xl font-semibold mb-4">Text to Speech</h2>

            <div className="space-y-5">
                {/* Text Input */}
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type something to say..."
                    className="w-full p-3 rounded-lg bg-background border min-h-[100px] focus:outline-none focus:ring-2 focus:ring-primary"
                />

                {/* Voice Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Voice Type</label>
                        <div className="space-y-2">
                            {Object.entries(voicesByType).map(([type, typeVoices]) => (
                                typeVoices.length > 0 && (
                                    <select
                                        key={type}
                                        className="w-full p-2 rounded border bg-background text-sm"
                                        value={selectedVoice?.name || ''}
                                        onChange={(e) => {
                                            const voice = voices.find(v => v.name === e.target.value);
                                            setSelectedVoice(voice);
                                        }}
                                    >
                                        <option value="">{type} Voices</option>
                                        {typeVoices.map(voice => (
                                            <option key={voice.name} value={voice.name}>
                                                {voice.name} ({voice.lang})
                                            </option>
                                        ))}
                                    </select>
                                )
                            ))}
                        </div>
                    </div>

                    {/* Selected Voice Info */}
                    {selectedVoice && (
                        <div className="p-3 bg-background border rounded-lg">
                            <p className="text-sm font-medium">Current Voice</p>
                            <p className="text-sm text-muted-foreground">{selectedVoice.name}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Type: <span className="font-medium">{getVoiceType(selectedVoice)}</span>
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Language: <span className="font-medium">{selectedVoice.lang}</span>
                            </p>
                        </div>
                    )}
                </div>

                {/* Speech Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Speech Rate: {speechRate.toFixed(1)}x
                        </label>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">Slow</span>
                            <input
                                type="range"
                                min="0.5"
                                max="2"
                                step="0.1"
                                value={speechRate}
                                onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                                className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
                            />
                            <span className="text-xs text-muted-foreground">Fast</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {speechRate < 1 ? 'Slower for clarity' : speechRate > 1 ? 'Faster pace' : 'Normal pace'}
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Pitch: {pitch.toFixed(1)}x
                        </label>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">Deep</span>
                            <input
                                type="range"
                                min="0.5"
                                max="2"
                                step="0.1"
                                value={pitch}
                                onChange={(e) => setPitch(parseFloat(e.target.value))}
                                className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
                            />
                            <span className="text-xs text-muted-foreground">High</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {pitch < 1 ? 'Deeper voice' : pitch > 1 ? 'Higher voice' : 'Normal pitch'}
                        </p>
                    </div>
                </div>

                {/* Preset Options */}
                <div>
                    <label className="block text-sm font-medium mb-2">Quick Presets</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <button
                            onClick={() => { setSpeechRate(0.8); setPitch(0.9); }}
                            className="px-3 py-2 text-xs bg-background border rounded hover:bg-primary/10 transition-colors"
                        >
                            Slow & Clear
                        </button>
                        <button
                            onClick={() => { setSpeechRate(1); setPitch(1); }}
                            className="px-3 py-2 text-xs bg-background border rounded hover:bg-primary/10 transition-colors"
                        >
                            Normal
                        </button>
                        <button
                            onClick={() => { setSpeechRate(1.25); setPitch(1.1); }}
                            className="px-3 py-2 text-xs bg-background border rounded hover:bg-primary/10 transition-colors"
                        >
                            Slightly Fast
                        </button>
                        <button
                            onClick={() => { setSpeechRate(1.5); setPitch(1.2); }}
                            className="px-3 py-2 text-xs bg-background border rounded hover:bg-primary/10 transition-colors"
                        >
                            Fast
                        </button>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                    <button
                        onClick={handleSpeak}
                        disabled={!input || isSpeaking}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <Volume2 className="w-4 h-4" />
                        Speak
                    </button>
                    {isSpeaking && (
                        <button
                            onClick={cancel}
                            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition-all"
                        >
                            <Square className="w-4 h-4 fill-current" />
                            Stop
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
