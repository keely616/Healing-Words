import { afinn165 } from "afinn-165";
import { clean } from "./clean";
import { applyNegation } from "./negation";
import { HARSH_WORDS, KIND_WORDS, NEUTRAL_WORDS } from "./overrides";

// Returns "kind", "harsh" or "neutral" for one lowercase word.
// Our own short lists are checked first and win; the downloaded list covers the rest.
export function rateWord(word) {
    if (NEUTRAL_WORDS.includes(word)) return "neutral";
    if (KIND_WORDS.includes(word)) return "kind";
    if (HARSH_WORDS.includes(word)) return "harsh";

    const rating = Object.hasOwn(afinn165, word) ? afinn165[word] : 0;

    if (rating > 0) return "kind";
    if (rating < 0) return "harsh";

    return "neutral";
}

// Turns a spoken phrase into [{ text, kind }]. `askApi` is the connection
// point for an online word service; it is not passed yet, so it is off.
export async function classifyWords(phrase, askApi) {
    const texts = phrase.trim().split(/\s+/).filter(Boolean);
    const words = await Promise.all(
        texts.map(async (text) => {
            const word = clean(text);
            const kind = rateWord(word);
            if (kind !== "neutral" || !askApi) return { text, kind };
            try {
                return { text, kind: await askApi(word) };
            } catch {
                return { text, kind: "neutral" }; // a failed lookup never interrupts the game
            }
        }),
    );
    return applyNegation(words);
}
