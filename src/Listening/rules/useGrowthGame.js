import { useEffect, useRef, useState } from "react";
import { applyPhrase, createState } from "./growthState";
import { parseDevState } from "./devState";
import { floatsFor } from "./floats";
import { describeStageChange } from "../stages/main-stage/stageList";

const WATERING_PLAY_MS = 1770; // one play of watering.gif
const WATERING_PLAYS = 2;
const WATERING_MS = WATERING_PLAY_MS * WATERING_PLAYS;

const initialGame = () => (import.meta.env.DEV ? parseDevState(window.location.search) : createState());

// Holds the plant's state, what the last phrase did, and where the session began.
// `wateringId` is the id of the kind phrase being watered for, or null.
export function useGrowthGame() {
    const [view, setView] = useState(() => ({
        game: initialGame(),
        event: null,
        sessionStart: null,
        floats: [],
        wateringId: null,
    }));
    // Phrases arrive from microphone callbacks, so read the latest state from a ref.
    const latest = useRef(view);
    const wateringTimer = useRef(null);

    const update = (changes) => {
        latest.current = { ...latest.current, ...changes };
        setView(latest.current);
    };

    // Water the plant once; a new kind phrase restarts the clip.
    const startWatering = (id) => {
        clearTimeout(wateringTimer.current);
        wateringTimer.current = setTimeout(() => update({ wateringId: null }), WATERING_MS);
        return id;
    };

    useEffect(() => () => clearTimeout(wateringTimer.current), []);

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
        update({
            game: state,
            event: next,
            floats: [...floats, ...floatsFor(next)],
            ...(gained > 0 && { wateringId: startWatering(next.id) }),
        });
        return state;
    };

    // The event id keeps counting across sessions so float ids stay unique.
    const startSession = () => {
        const { game, event } = latest.current;
        update({ sessionStart: game.points, event: event && { ...event, words: [], message: "" } });
    };

    const removeFloat = (id) => update({ floats: latest.current.floats.filter((float) => float.id !== id) });

    const reset = () => {
        clearTimeout(wateringTimer.current);
        update({ game: createState(), event: null, sessionStart: null, floats: [], wateringId: null });
    };

    return { ...view, say, startSession, removeFloat, reset };
}
