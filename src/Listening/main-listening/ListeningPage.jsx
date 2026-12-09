import "./Listening.css";
import Header from "../../Header/Header";
import ReminderNote from "../components/ReminderNote";
import JournalCard from "../components/JournalCard";
import FooterNav from "../components/FooterNav";
import LiveWords from "../components/LiveWords";
import FloatingScore from "../components/FloatingScore";
import ReplantPlaceholder from "../components/ReplantPlaceholder";
import DevPanel from "../components/DevPanel";
import { useSpeechGrowth } from "../../hooks/useSpeechGrowth";
import { useGrowthGame } from "../growthState/useGrowthGame";
import { getStage } from "../stages/main-stage/stageList";

// Scrapbook-style page where the user speaks and watches the plant grow.
function ListeningPage() {
    const speech = useSpeechGrowth();
    const { game, event, say, reset } = useGrowthGame();
    const stage = getStage(game.points);

    const handleSay = (words) => {
        if (say(words).dead) speech.stop();
    };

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
                                {event && <FloatingScore key={event.id} {...event} />}
                                <ReminderNote />
                            </div>
                            <LiveWords words={event?.words} />
                        </div>
                        {/* Right column: journal card with the controls */}
                        <div className="lp-right">
                            <JournalCard speech={speech} game={game} stageName={stage.name} message={event?.message} />
                            <FooterNav />
                        </div>
                    </main>
                )}

                {import.meta.env.DEV && <DevPanel onSay={handleSay} onReset={reset} />}

                {/* Paper-grain texture over the whole page */}
                <div className="lp-grain"></div>
            </div>
        </>
    );
}

export default ListeningPage;
