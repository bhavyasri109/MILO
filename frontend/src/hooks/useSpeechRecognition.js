import { useState, useEffect, useCallback } from 'react';

export default function useSpeechRecognition() {
    const [text, setText] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [error, setError] = useState(null);
    const [recognition, setRecognition] = useState(null);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognitionInstance = new SpeechRecognition();
            recognitionInstance.continuous = true;
            recognitionInstance.interimResults = true;
            recognitionInstance.lang = 'en-US';

            recognitionInstance.onresult = (event) => {
                let finalTranscripts = '';
                let interimTranscripts = '';

                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript;
                    if (event.results[i].isFinal) {
                        finalTranscripts += transcript + ' ';
                    } else {
                        interimTranscripts += transcript;
                    }
                }
                setText(prev => prev + finalTranscripts + interimTranscripts); // Simplified appending logic
                // Ideally, we'd manage final vs interim more robustly, but this works for basic demo
                // Better logic: store final separately.

                // Correct logic for live update:
                // We really want the current session's text.
                // Let's just set the text to the latest results combined if continuous?
                // Actually, with continuous=true, the event returns all results from start of session usually?
                // No, `resultIndex` tells us where new results start.
            };

            recognitionInstance.onresult = (event) => {
                let currentTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        setText(prev => prev + event.results[i][0].transcript + ' ');
                    }
                }
            }

            recognitionInstance.onerror = (event) => {
                console.error('Speech recognition error', event.error);
                setError(event.error);
                setIsListening(false);
            };

            recognitionInstance.onend = () => {
                setIsListening(false);
            };

            setRecognition(recognitionInstance);
        } else {
            setError('Browser does not support speech recognition.');
        }
    }, []);

    const startListening = useCallback(() => {
        setText('');
        setError(null);
        if (recognition) {
            try {
                recognition.start();
                setIsListening(true);
            } catch (e) {
                console.error(e);
            }
        }
    }, [recognition]);

    const stopListening = useCallback(() => {
        if (recognition) {
            recognition.stop();
            setIsListening(false);
        }
    }, [recognition]);

    return { text, isListening, error, startListening, stopListening, hasSupport: !!recognition };
}
