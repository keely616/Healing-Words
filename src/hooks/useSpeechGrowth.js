import { useEffect, useRef, useState } from "react";

// The browser's speech API (Chrome/Edge only). Undefined if unsupported.
const SpeechRecognition =
    typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);

// Messages for the problems that end a session. Other errors (such as
// silence) are ignored, and onend restarts recognition.
const ERROR_MESSAGES = {
    "not-allowed": "Microphone access was blocked.",
    "service-not-allowed": "Microphone access was blocked.",
    "audio-capture": "No microphone was found.",
    network: "Speech recognition lost its connection.",
};

// Start, pause and stop the microphone. `onPhrase(text, stop)` is called
// once for each finished phrase.
// status: 'idle' | 'listening' | 'paused'
export function useSpeechGrowth(onPhrase) {
    const [status, setStatus] = useState("idle");
    const [message, setMessage] = useState(""); // feedback shown to the user

    // Refs hold values that must stay current inside the recognition
    // callbacks without triggering a re-render.
    const recognitionRef = useRef(null); // the active recognition session
    const statusRef = useRef("idle");    // mirrors `status` for callbacks
    const onPhraseRef = useRef(onPhrase);

    useEffect(() => {
        onPhraseRef.current = onPhrase;
    });

    // Keep the state and its ref in sync.
    const updateStatus = (next) => {
        statusRef.current = next;
        setStatus(next);
    };

    // Stop the current session. Clear the ref first so onend won't restart it.
    const endRecognition = () => {
        const recognition = recognitionRef.current;
        recognitionRef.current = null;
        if (recognition) recognition.stop();
    };

    // End the session.
    const stop = () => {
        if (statusRef.current === "idle") return;
        updateStatus("idle");
        endRecognition();
    };

    // Create a new recognition session and start listening.
    const beginRecognition = () => {
        const recognition = new SpeechRecognition();
        recognition.continuous = true; // keep listening across pauses in speech

        // Only final results arrive (interimResults is off). The last one can
        // arrive just after Stop, and still counts.
        recognition.onresult = (e) => {
            for (let i = e.resultIndex; i < e.results.length; i++) {
                if (e.results[i].isFinal) onPhraseRef.current(e.results[i][0].transcript, stop);
            }
        };

        recognition.onerror = (e) => {
            const problem = ERROR_MESSAGES[e.error];
            if (!problem) return;
            setMessage(problem);
            stop();
        };

        // Browsers end recognition after silence; restart while still listening.
        recognition.onend = () => {
            if (statusRef.current === "listening" && recognitionRef.current === recognition) {
                try {
                    recognition.start();
                } catch {
                    // already started
                }
            }
        };

        recognition.start();
        recognitionRef.current = recognition;
    };

    // Start (or resume) listening.
    const start = () => {
        if (!SpeechRecognition) {
            setMessage("Speech recognition is not supported in this browser.");
            return;
        }
        if (statusRef.current === "listening") return; // already running
        setMessage("");
        updateStatus("listening");
        beginRecognition();
    };

    // Toggle between paused and listening.
    const pause = () => {
        if (statusRef.current === "listening") {
            updateStatus("paused");
            endRecognition();
        } else if (statusRef.current === "paused") {
            start();
        }
    };

    // On unmount (e.g. leaving the page), shut the microphone off.
    useEffect(
        () => () => {
            statusRef.current = "idle";
            const recognition = recognitionRef.current;
            recognitionRef.current = null;
            if (recognition) recognition.stop();
        },
        [],
    );

    return { status, message, supported: Boolean(SpeechRecognition), start, pause, stop };
}
