// "+N" / "-M" shown briefly over the photo, in the order the words were said.
// Give it a new `key` for each phrase so it appears again.
function FloatingScore({ gained, lost, first }) {
    const gain = gained > 0 && <span key="gain" className="score-gain">+{gained}</span>;
    const loss = lost > 0 && <span key="loss" className="score-loss">-{lost}</span>;
    return (
        <div className="mono floating-score" aria-live="polite">
            {first === "harsh" ? [loss, gain] : [gain, loss]}
        </div>
    );
}

export default FloatingScore;
