import { clean } from "./clean";
import { FILLER_WORDS, NEGATORS } from "./overrides";

const isNegator = (text) => NEGATORS.includes(clean(text));

// `words` is [{ text, kind }] in spoken order. Returns a new list in which a
// kind or harsh word that follows a negator ("not good") is rated differently.
export function applyNegation(words) {
    return words.map((word, i) => {
        const previous = words.slice(0, i).findLast(({ text }) => !FILLER_WORDS.includes(clean(text)));
        return previous && isNegator(previous.text) ? { ...word, kind: "neutral" } : word;
    });
}
