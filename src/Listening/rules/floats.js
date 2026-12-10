const STAGGER_SECONDS = 0.4; // gap between the two numbers of a mixed phrase
const SPREAD_PX = 36;        // sideways offset so quick phrases do not overlap

// The numbers one phrase sends up off the photo.
// Input:  { id, gained, lost, first }  (the `event` from useGrowthGame)
// Output: [{ id, text, tone, delay, shift }]  (see floats.test.js for exact shapes)
export function floatsFor({ id, gained, lost, first }) {
    const gain = gained > 0 && { id: `${id}-gain`, text: `+${gained}`, tone: "gain" };
    const loss = lost > 0 && { id: `${id}-loss`, text: `-${lost}`, tone: "loss" };
    const ordered = (first === "harsh" ? [loss, gain] : [gain, loss]).filter(Boolean);
    const shift = ((id % 3) - 1) * SPREAD_PX;
    return ordered.map((float, index) => ({ ...float, delay: index * STAGGER_SECONDS, shift }));
}