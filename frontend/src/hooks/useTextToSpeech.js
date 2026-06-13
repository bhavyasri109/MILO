import { useState, useEffect, useCallback } from 'react';

export default function useTextToSpeech() {
    const [voices, setVoices] = useState([]);
    const [selectedVoice, setSelectedVoice] = useState(null);
    const [speechRate, setSpeechRate] = useState(1);
    const [pitch, setPitch] = useState(1);
    const [isSpeaking, setIsSpeaking] = useState(false);

    useEffect(() => {
        const speech = window.speechSynthesis;

        const updateVoices = () => {
            const availableVoices = speech.getVoices();
            setVoices(availableVoices);
            if (availableVoices.length > 0 && !selectedVoice) {
                // Prefer a good default if available, or just the first one
                setSelectedVoice(availableVoices[0]);
            }
        };

        updateVoices();
        if (speech.onvoiceschanged !== undefined) {
            speech.onvoiceschanged = updateVoices;
        }

        return () => {
            if (speech.onvoiceschanged !== undefined) {
                speech.onvoiceschanged = null;
            }
        };
    }, [selectedVoice]);

    const speak = useCallback((text) => {
        if (!text) return;

        const speech = window.speechSynthesis;
        // Cancel any current speaking
        speech.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }

        // Apply speech rate and pitch for clearer understanding
        utterance.rate = speechRate;
        utterance.pitch = pitch;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = (e) => {
            console.error("TTS Error:", e);
            setIsSpeaking(false);
        };

        speech.speak(utterance);
    }, [selectedVoice, speechRate, pitch]);

    const cancel = useCallback(() => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    }, []);

    return { 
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
    };
}
