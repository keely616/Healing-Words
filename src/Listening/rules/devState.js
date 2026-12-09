import { createState, MAX_POINTS } from "./growthState";

// Lets a developer jump to a state, e.g. /listening?points=65&wilted=1
export function parseDevState(search) {
    const params = new URLSearchParams(search);
    const points = Math.min(MAX_POINTS, Math.max(0, Number(params.get("points")) || 0));
    return createState({ points, wilted: params.get("wilted") === "1" });
}
