import { clean } from "./clean";
import { NEGATORS } from "./overrides";

const isNegator = (text) => NEGATORS.includes(clean(text));

// `words` is [{ text, kind }] in spoken order. Returns a new list in which a
// kind or harsh word that follows a negator ("not good") is rated differently.
export function applyNegation(words) {
    // ponytail: looks back one word only, so "not very good" still counts as kind.
    return words.map((word, i) => (i > 0 && isNegator(words[i - 1].text) ? { ...word, kind: "neutral" } : word));
}
