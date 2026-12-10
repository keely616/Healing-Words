import { describe, expect, test } from "vitest";
import { classifyWords } from "./classifyWords";

// The kind given to the last word of a phrase.
const lastKind = async (phrase) => (await classifyWords(phrase)).at(-1).kind;

describe("negation", () => {
    test("does not count a negated kind word as kind", async () => {
        expect(await lastKind("not good")).not.toBe("kind");
        expect(await lastKind("never beautiful")).not.toBe("kind");
    });
    test("does not count a negated harsh word as harsh", async () => {
        expect(await lastKind("not bad")).not.toBe("harsh");
    });
    test("recognises contractions, capitals and curly apostrophes", async () => {
        expect(await lastKind("Don't hate")).not.toBe("harsh");
        expect(await lastKind("isn’t great")).not.toBe("kind");
    });
    test("reaches past filler words", async () => {
        expect(await lastKind("not very good")).toBe("neutral");
        expect(await lastKind("never really that bad")).toBe("neutral");
        expect(await lastKind("so very good")).toBe("kind");
    });
    test("stops at any other word", async () => {
        expect(await lastKind("not today, beautiful")).toBe("kind");
    });
    test("leaves neutral words and ordinary phrases alone", async () => {
        expect(await lastKind("not table")).toBe("neutral");
        expect(await lastKind("so good")).toBe("kind");
    });
    test("keeps every spoken word", async () => {
        const words = await classifyWords("you are not bad");
        expect(words.map((w) => w.text)).toEqual(["you", "are", "not", "bad"]);
    });
});
