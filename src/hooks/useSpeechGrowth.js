import { useEffect, useRef, useState } from "react";

// The browser's speech API (Chrome/Edge only). Undefined if unsupported.
const SpeechRecognition =
    typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);

// Start, pause and stop the microphone. Scoring from speech comes in the next round.
// Returns the session state plus start / pause / stop controls.
// status: 'idle' | 'listening' | 'paused'
export function useSpeechGrowth() {
    const [status, setStatus] = useState("idle");
    const [message, setMessage] = useState(""); // feedback shown to the user

    // Refs hold values that must stay current inside the recognition
    // callbacks without triggering a re-render.
    const recognitionRef = useRef(null); // the active recognition session
    const statusRef = useRef("idle");    // mirrors `status` for callbacks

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

    // Create a new recognition session and start listening.
    const beginRecognition = () => {
        const recognition = new SpeechRecognition();
        recognition.continuous = true; // keep listening across pauses in speech

        // If the user denies microphone access, tell them and reset.
        recognition.onerror = (e) => {
            if (e.error === "not-allowed" || e.error === "service-not-allowed") {
                setMessage("Microphone access was blocked.");
                updateStatus("idle");
            }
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

    // End the session.
    const stop = () => {
        if (statusRef.current === "idle") return;
        updateStatus("idle");
        endRecognition();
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
