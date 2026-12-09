import { useRef, useState } from "react";
import { applyPhrase, createState } from "./growthState";
import { parseDevState } from "./devState";
import { describeStageChange } from "../stages/main-stage/stageList";

const initialGame = () => (import.meta.env.DEV ? parseDevState(window.location.search) : createState());

// Holds the plant's state, what the last phrase did, and where the session began.
export function useGrowthGame() {
    const [view, setView] = useState(() => ({ game: initialGame(), event: null, sessionStart: null }));
    // Phrases arrive from microphone callbacks, so read the latest state from a ref.
    const latest = useRef(view);

    const update = (changes) => {
        latest.current = { ...latest.current, ...changes };
        setView(latest.current);
    };

    // `words` is [{ text, kind }]. Returns the plant's new state.
    const say = (words) => {
        const { game, event } = latest.current;
        const { state, gained, lost, first } = applyPhrase(game, words.map((word) => word.kind));
        update({
            game: state,
            event: {
                id: (event?.id ?? 0) + 1,
                words,
                gained,
                lost,
                first,
                message: describeStageChange(game.points, state.points),
            },
        });
        return state;
    };

    const startSession = () => update({ sessionStart: latest.current.game.points, event: null });

    const reset = () => update({ game: createState(), event: null, sessionStart: null });

    return { ...view, say, startSession, reset };
}
