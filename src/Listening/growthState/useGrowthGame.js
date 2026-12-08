import { useState } from "react";
import { applyPhrase, createState } from "./growthState";
import { parseDevState } from "./devState";
import { describeStageChange } from "../stages/main-stage/stageList";

const initialGame = () => (import.meta.env.DEV ? parseDevState(window.location.search) : createState());

// Holds the plant's state and what the last phrase did.
export function useGrowthGame() {
    const [{ game, event }, setState] = useState(() => ({ game: initialGame(), event: null }));

    // `words` is [{ text, kind }]. Returns the plant's new state.
    const say = (words) => {
        const { state, gained, lost, first } = applyPhrase(game, words.map((word) => word.kind));
        setState({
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

    const reset = () => setState({ game: createState(), event: null });

    return { game, event, say, reset };
}
