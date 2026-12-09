// The last phrase, with kind words in green and harsh words in red.
function LiveWords({ words = [] }) {
    return (
        <p className="handwritten live-words">
            {words.map((word, i) => (
                <span key={i} className={`word-${word.kind}`}>{word.text} </span>
            ))}
        </p>
    );
}

export default LiveWords;
