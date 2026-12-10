// import { useEffect, useRef, useState } from "react";

// // The browser's speech API (Chrome/Edge only). Undefined if unsupported.
// const SpeechRecognition =
//     typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);

// // Messages for the problems that end a session. Other errors (such as
// // silence) are ignored, and onend restarts recognition.
// const ERROR_MESSAGES = {
//     "not-allowed": "Microphone access was blocked.",
//     "service-not-allowed": "Microphone access was blocked.",
//     "audio-capture": "No microphone was found.",
//     network: "Speech recognition lost its connection.",
// };

// // Start, pause and stop the microphone. `onPhrase(text, stop)` is called
// // once for each finished phrase.
// // status: 'idle' | 'listening' | 'paused'
// export function useSpeechGrowth(onPhrase) {
//     const [status, setStatus] = useState("idle");
//     const [message, setMessage] = useState(""); // feedback shown to the user

//     // Refs hold values that must stay current inside the recognition
//     // callbacks without triggering a re-render.
//     const recognitionRef = useRef(null); // the active recognition session
//     const statusRef = useRef("idle");    // mirrors `status` for callbacks
//     const onPhraseRef = useRef(onPhrase);

//     useEffect(() => {
//         onPhraseRef.current = onPhrase;
//     });

//     // Keep the state and its ref in sync.
//     const updateStatus = (next) => {
//         statusRef.current = next;
//         setStatus(next);
//     };

//     // Stop the current session. Clear the ref first so onend won't restart it.
//     const endRecognition = () => {
//         const recognition = recognitionRef.current;
//         recognitionRef.current = null;
//         if (recognition) recognition.stop();
//     };

//     // End the session.
//     const stop = () => {
//         if (statusRef.current === "idle") return;
//         updateStatus("idle");
//         endRecognition();
//     };

//     // Create a new recognition session and start listening.
//     const beginRecognition = () => {
//         const recognition = new SpeechRecognition();
//         recognition.continuous = true; // keep listening across pauses in speech

//         // Only final results arrive (interimResults is off). The last one can
//         // arrive just after Stop, and still counts.
//         recognition.onresult = (e) => {
//             for (let i = e.resultIndex; i < e.results.length; i++) {
//                 if (e.results[i].isFinal) onPhraseRef.current(e.results[i][0].transcript, stop);
//             }
//         };

//         recognition.onerror = (e) => {
//             const problem = ERROR_MESSAGES[e.error];
//             if (!problem) return;
//             setMessage(problem);
//             stop();
//         };

//         // Browsers end recognition after silence; restart while still listening.
//         recognition.onend = () => {
//             if (statusRef.current === "listening" && recognitionRef.current === recognition) {
//                 try {
//                     recognition.start();
//                 } catch {
//                     // already started
//                 }
//             }
//         };

//         recognition.start();
//         recognitionRef.current = recognition;
//     };

//     // Start (or resume) listening.
//     const start = () => {
//         if (!SpeechRecognition) {
//             setMessage("Speech recognition is not supported in this browser.");
//             return;
//         }
//         if (statusRef.current === "listening") return; // already running
//         setMessage("");
//         updateStatus("listening");
//         beginRecognition();
//     };

//     // Toggle between paused and listening.
//     const pause = () => {
//         if (statusRef.current === "listening") {
//             updateStatus("paused");
//             endRecognition();
//         } else if (statusRef.current === "paused") {
//             start();
//         }
//     };

//     // On unmount (e.g. leaving the page), shut the microphone off.
//     useEffect(
//         () => () => {
//             statusRef.current = "idle";
//             const recognition = recognitionRef.current;
//             recognitionRef.current = null;
//             if (recognition) recognition.stop();
//         },
//         [],
//     );

//     return { status, message, supported: Boolean(SpeechRecognition), start, pause, stop };
// }

import { useEffect, useRef, useState } from "react";

const SpeechRecognition =
    typeof window !== "undefined" &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);

const ERROR_MESSAGES = {
    "not-allowed": "Microphone access was blocked.",
    "service-not-allowed": "Microphone access was blocked.",
    "audio-capture": "No microphone was found.",
    network: "Speech recognition lost its connection.",
};

export function useSpeechGrowth(onPhrase) {
    const [status, setStatus] = useState("idle");
    const [message, setMessage] = useState("");
    const [transcript, setTranscript] = useState("");

    const recognitionRef = useRef(null);
    const statusRef = useRef("idle");
    const transcriptRef = useRef("");
    const onPhraseRef = useRef(onPhrase);
    const shouldProcessRef = useRef(false);

    useEffect(() => {
        onPhraseRef.current = onPhrase;
    }, [onPhrase]);

    const updateStatus = (next) => {
        statusRef.current = next;
        setStatus(next);
    };

    const beginRecognition = () => {
        const recognition = new SpeechRecognition();
        const transcriptAtStart = transcriptRef.current;

        recognition.continuous = true;

        recognition.onresult = (e) => {
            let recognitionTranscript = "";
        
            for (let i = 0; i < e.results.length; i++) {
                recognitionTranscript += e.results[i][0].transcript + " ";
            }
        
            const updatedTranscript = [transcriptAtStart, recognitionTranscript.trim()]
                .filter(Boolean)
                .join(" ");
        
            transcriptRef.current = updatedTranscript;
            setTranscript(updatedTranscript);
        };

        recognition.onerror = (e) => {
            const problem = ERROR_MESSAGES[e.error];

            if (problem) {
                setMessage(problem);
                shouldProcessRef.current = false;
                updateStatus("idle");
            }
        };

        recognition.onend = () => {
            // Restart if the browser ends recognition unexpectedly.
            if (
                statusRef.current === "listening" &&
                recognitionRef.current === recognition
            ) {
                try {
                    recognition.start();
                } catch {
                    // Recognition may already be running.
                }
                return;
            }

            if (recognitionRef.current === recognition) {
                recognitionRef.current = null;
            }

            // Only score after the user explicitly stops.
            if (shouldProcessRef.current) {
                shouldProcessRef.current = false;

                const finalTranscript = transcriptRef.current.trim();

                if (finalTranscript) {
                    onPhraseRef.current(finalTranscript);
                }
            }
        };

        recognitionRef.current = recognition;

        try {
            recognition.start();
        } catch {
            recognitionRef.current = null;
            updateStatus("idle");
            setMessage("Could not start speech recognition. Please try again.");
        }
    };

    const start = () => {
        if (!SpeechRecognition) {
            setMessage("Speech recognition is not supported in this browser.");
            return;
        }

        if (statusRef.current === "listening") return;

        // A new session starts fresh. Resuming a paused session keeps its transcript.
        if (statusRef.current === "idle") {
            transcriptRef.current = "";
            setTranscript("");
            shouldProcessRef.current = false;
        }

        setMessage("");
        updateStatus("listening");
        beginRecognition();
    };

    const stop = () => {
        if (statusRef.current === "idle") return;

        shouldProcessRef.current = true;
        updateStatus("idle");

        const recognition = recognitionRef.current;

        if (recognition) {
            recognition.stop();
        } else {
            // Handles stopping while paused.
            shouldProcessRef.current = false;

            const finalTranscript = transcriptRef.current.trim();

            if (finalTranscript) {
                onPhraseRef.current(finalTranscript);
            }
        }
    };

    const pause = () => {
        if (statusRef.current === "listening") {
            updateStatus("paused");

            const recognition = recognitionRef.current;
            recognitionRef.current = null;

            if (recognition) recognition.stop();
        } else if (statusRef.current === "paused") {
            start();
        }
    };

    useEffect(() => {
        return () => {
            statusRef.current = "idle";
            shouldProcessRef.current = false;

            const recognition = recognitionRef.current;
            recognitionRef.current = null;

            if (recognition) recognition.stop();
        };
    }, []);

    return {
        status,
        message,
        transcript,
        supported: Boolean(SpeechRecognition),
        start,
        pause,
        stop,
    };
}