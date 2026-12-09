// Stands in for the replant screen, which lives in its own folder.
// That component will receive `onReplant` and call it from its button.
function ReplantPlaceholder() {
    return <p className="handwritten replant-placeholder">Your plant has died</p>;
}

export default ReplantPlaceholder;
