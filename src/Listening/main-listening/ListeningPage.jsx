import "./Listening.css";
import Header from "../../Header/Header";
import ReminderNote from "../components/ReminderNote";
import JournalCard from "../components/JournalCard";
import FooterNav from "../components/FooterNav";
import LiveWords from "../components/LiveWords";
import FloatingScore from "../components/FloatingScore";
import ReplantPlaceholder from "../components/ReplantPlaceholder";
import { useSpeechGrowth } from "../../hooks/useSpeechGrowth";
import { useGrowthGame } from "../rules/useGrowthGame";
import { describeSession } from "../rules/sessionMessage";
import { getStage } from "../stages/main-stage/stageList";
import { classifyWords } from "../words/classifyWords";

// Scrapbook-style page where the user speaks and watches the plant grow.
function ListeningPage() {
    const { game, event, floats, sessionStart, say, startSession, removeFloat, reset } = useGrowthGame();
    const stage = getStage(game.points);

    // const handlePhrase = async (text, stop) => {
    //     const words = await classifyWords(text);
    //     if (words.length && say(words).dead) stop();
    // };
    const handlePhrase = async (text) => {
        const words = await classifyWords(text);
    
        if (words.length) {
            say(words);
        }
    };
    const speech = useSpeechGrowth(handlePhrase);

    // Pressing Start from idle begins a new session total; resuming does not.
    const controls = {
        ...speech,
        start: () => {
            if (speech.status === "idle") startSession();
            speech.start();
        },
    };

    const isSessionOver = speech.status === "idle" && sessionStart !== null;
    const gameMessage = isSessionOver ? describeSession(game.points - sessionStart) : event?.message;

    return (
        <>
            <Header />
            <div className="lp">
                {/* Soft background wash */}
                <div className="watercolor-bg"></div>

                {game.dead ? (
                    <main>
                        <ReplantPlaceholder onReplant={reset} />
                    </main>
                ) : (
                    <main className="lp-main">
                        {/* Left column: the plant for this stage, then the words heard */}
                        <div className="lp-left">
                            <div className="lp-plant">
                                <stage.Component wilted={game.wilted} isListening={speech.status === "listening"} />
                                <FloatingScore floats={floats} onDone={removeFloat} />
                                <ReminderNote />
                            </div>
                            <LiveWords words={event?.words} />
                            <div className="lp-transcript" aria-live="polite">
                                <p className="mono">YOUR TRANSCRIPT</p>
                                <p>
                                    {speech.transcript ||
                                        (speech.status === "listening"
                                            ? "Listening..."
                                            : "Your words will appear here.")}
                                </p>
                            </div>
                        </div>
                        {/* Right column: journal card with the controls */}
                        <div className="lp-right">
                            <JournalCard speech={controls} game={game} stageName={stage.name} message={speech.message ? "" : gameMessage} />
                            <FooterNav />
                        </div>
                    </main>
                )}

                {/* Paper-grain texture over the whole page */}
                <div className="lp-grain"></div>
            </div>
        </>
    );
}

export default ListeningPage;
