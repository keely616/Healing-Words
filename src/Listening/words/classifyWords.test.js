import { describe, expect, test } from "vitest";
import { classifyWords, rateWord } from "./classifyWords";

describe("rateWord", () => {
    test("uses our own lists", () => {
        expect(rateWord("supple")).toBe("kind");
        expect(rateWord("wither")).toBe("harsh");
    });
    test("falls back to the downloaded list", () => {
        expect(rateWord("beautiful")).toBe("kind");
        expect(rateWord("hate")).toBe("harsh");
    });
    test("lets our neutral list win over the downloaded list", () => {
        expect(rateWord("like")).toBe("neutral");
        expect(rateWord("no")).toBe("neutral");
    });
    test("treats unknown words, including object property names, as neutral", () => {
        expect(rateWord("table")).toBe("neutral");
        expect(rateWord("constructor")).toBe("neutral");
    });
});

describe("classifyWords", () => {
    test("keeps the spoken text and ignores case and punctuation", async () => {
        expect(await classifyWords("  You're Beautiful! ")).toEqual([
            { text: "You're", kind: "neutral" },
            { text: "Beautiful!", kind: "kind" },
        ]);
    });
    test("returns nothing for silence", async () => {
        expect(await classifyWords("   ")).toEqual([]);
    });
    test("asks the service only about neutral words", async () => {
        const asked = [];
        const askApi = async (word) => { asked.push(word); return "kind"; };
        const result = await classifyWords("hate zesty", askApi);
        expect(asked).toEqual(["zesty"]);
        expect(result.map((w) => w.kind)).toEqual(["harsh", "kind"]);
    });
    test("counts a failed service call as neutral", async () => {
        const askApi = async () => { throw new Error("offline"); };
        expect((await classifyWords("zesty", askApi))[0].kind).toBe("neutral");
    });
});
