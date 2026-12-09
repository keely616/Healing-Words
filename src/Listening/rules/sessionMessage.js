// What a whole listening session did, shown after Stop.
// `net` is the points at the end minus the points at the start.
export function describeSession(net) {
    if (net === 0) {
        return "Your plant stayed the same";
    }
    const size = Math.abs(net);
    const verb = net > 0 ? "gained" : "cost";
    const unit = size === 1 ? "point" : "points";
    return `Your words ${verb} ${size} ${unit}`;
}