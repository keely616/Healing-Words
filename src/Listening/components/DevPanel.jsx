const kind = (text) => ({ text, kind: "kind" });
const harsh = (text) => ({ text, kind: "harsh" });
const plain = (text) => ({ text, kind: "neutral" });

const PHRASES = {
    "Kind word": [plain("You"), plain("look"), kind("beautiful")],
    "Harsh word": [plain("I"), harsh("hate"), plain("your"), plain("leaves")],
    "Mixed phrase": [
        plain("I"), harsh("hate"), plain("your"), plain("roots,"),
        plain("but"), plain("your"), plain("pot"), plain("looks"), kind("nice"),
    ],
};

// Development-only buttons that stand in for speaking.
function DevPanel({ onSay, onReset }) {
    return (
        <div className="mono dev-panel">
            {Object.entries(PHRASES).map(([label, words]) => (
                <button key={label} type="button" onClick={() => onSay(words)}>{label}</button>
            ))}
            <button type="button" onClick={onReset}>Reset</button>
        </div>
    );
}

export default DevPanel;
