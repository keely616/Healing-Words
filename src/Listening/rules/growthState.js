// The game rules, with no React or microphone code so they can be tested.
export const MAX_POINTS = 100;
const STREAK_TO_CHANGE = 3; // words in a row needed to wilt or recover
const WILTED_PENALTY = 5;   // points lost per harsh word while wilted

// A fresh healthy seed. Pass `overrides` to start from any other state.
export function createState(overrides = {}) {
    return { points: 0, wilted: false, dead: false, badStreak: 0, kindStreak: 0, ...overrides };
}

// Keeps the score between 0 and MAX_POINTS.
const clamp = (points) => Math.min(MAX_POINTS, Math.max(0, points));

// What a harsh word costs the plant right now.
const harshCost = (state) => (state.wilted ? WILTED_PENALTY : 1);

// Returns the state after one spoken word. `kind` is "kind", "harsh" or "neutral".
// Never change `state` itself: return a copy, e.g. { ...state, points: 5 }.
export function applyWord(state, kind) {
    // 1. Dead plant or neutral word: nothing changes.
    if (state.dead || kind === "neutral") return state;

    // 2. Kind word: +1 point.
    //      healthy -> badStreak back to 0
    //      wilted  -> kindStreak + 1; at STREAK_TO_CHANGE the plant is healthy again
    if (kind === "kind") {
        const points = clamp(state.points + 1);

        if (!state.wilted) {
            return { ...state, points, badStreak: 0 };
        }
        const kindStreak = state.kindStreak + 1;
        if (kindStreak === STREAK_TO_CHANGE) {
            return createState({ points });
        }
        return { ...state, points, kindStreak };
    }

    // 3. Harsh word: lose harshCost(state).
    //      healthy -> badStreak + 1; at STREAK_TO_CHANGE the plant wilts
    //      wilted  -> kindStreak back to 0; if points are now 0 the plant dies
    // Both streaks are 0 whenever the plant wilts or recovers.
    const points = clamp(state.points - harshCost(state));
    if (state.wilted) {
        return { ...state, points, dead: points === 0, kindStreak: 0 };
    }

    const badStreak = state.badStreak + 1;
    if (badStreak === STREAK_TO_CHANGE) {
        return { ...state, points, wilted: true, badStreak: 0 };
    }
    return { ...state, points, badStreak };
}

// Applies a whole phrase and totals what its words were worth.
export function applyPhrase(state, kinds) {
    return kinds.reduce(
        (result, kind) => {
            if (result.state.dead || kind === "neutral") return result;
            return {
                state: applyWord(result.state, kind),
                gained: result.gained + (kind === "kind" ? 1 : 0),
                lost: result.lost + (kind === "harsh" ? harshCost(result.state) : 0),
                first: result.first ?? kind,
            };
        },
        { state, gained: 0, lost: 0, first: null },
    );
}
