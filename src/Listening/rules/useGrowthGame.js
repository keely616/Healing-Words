import { useRef, useState } from "react";
import { applyPhrase, createState } from "./growthState";
import { parseDevState } from "./devState";
import { floatsFor } from "./floats";
import { describeStageChange } from "../stages/main-stage/stageList";

const initialGame = () => (import.meta.env.DEV ? parseDevState(window.location.search) : createState());

// Holds the plant's state, what the last phrase did, and where the session began.
export function useGrowthGame() {
    const [view, setView] = useState(() => ({ game: initialGame(), event: null, sessionStart: null, floats: [] }));
    // Phrases arrive from microphone callbacks, so read the latest state from a ref.
    const latest = useRef(view);

    const update = (changes) => {
        latest.current = { ...latest.current, ...changes };
        setView(latest.current);
    };

    // `words` is [{ text, kind }]. Returns the plant's new state.
    const say = (words) => {
        const { game, event, floats } = latest.current;
        const { state, gained, lost, first } = applyPhrase(game, words.map((word) => word.kind));
        const next = {
            id: (event?.id ?? 0) + 1,
            words,
            gained,
            lost,
            first,
            message: describeStageChange(game.points, state.points),
        };
        update({ game: state, event: next, floats: [...floats, ...floatsFor(next)] });
        return state;
    };

    // The event id keeps counting across sessions so float ids stay unique.
    const startSession = () => {
        const { game, event } = latest.current;
        update({ sessionStart: game.points, event: event && { ...event, words: [], message: "" } });
    };

    const removeFloat = (id) => update({ floats: latest.current.floats.filter((float) => float.id !== id) });

    const reset = () => update({ game: createState(), event: null, sessionStart: null, floats: [] });

    return { ...view, say, startSession, removeFloat, reset };
}
