import { describe, expect, it } from "vitest";
import { applyPhrase, applyWord, createState } from "./growthState";

const run = (state, ...kinds) => kinds.reduce(applyWord, state);

describe("healthy plant", () => {
    it("gains and loses one point per word", () => {
        expect(run(createState({ points: 10 }), "kind").points).toBe(11);
        expect(run(createState({ points: 10 }), "harsh").points).toBe(9);
    });

    it("stays within 0 and 100", () => {
        expect(run(createState(), "harsh").points).toBe(0);
        expect(run(createState({ points: 100 }), "kind").points).toBe(100);
    });

    it("wilts on the third harsh word in a row, which costs 1", () => {
        const state = run(createState({ points: 50 }), "harsh", "harsh", "harsh");
        expect(state).toMatchObject({ points: 47, wilted: true, badStreak: 0 });
    });

    it("breaks the streak with a kind word but not a neutral one", () => {
        expect(run(createState({ points: 50 }), "harsh", "harsh", "kind", "harsh").wilted).toBe(false);
        expect(run(createState({ points: 50 }), "harsh", "neutral", "harsh", "harsh").wilted).toBe(true);
    });
});

describe("wilted plant", () => {
    const wilted = createState({ points: 65, wilted: true });

    it("loses 5 per harsh word and gains 1 per kind word", () => {
        expect(run(wilted, "harsh").points).toBe(60);
        expect(run(wilted, "kind").points).toBe(66);
    });

    it("recovers after three kind words in a row", () => {
        expect(run(wilted, "kind", "kind", "kind")).toMatchObject({ points: 68, wilted: false, kindStreak: 0 });
        expect(run(wilted, "kind", "kind", "harsh", "kind").wilted).toBe(true);
    });

    it("dies when a harsh word leaves it at 0", () => {
        expect(run(createState({ points: 4, wilted: true }), "harsh")).toMatchObject({ points: 0, dead: true });
        expect(run(createState({ wilted: true }), "harsh").dead).toBe(true);
    });

    it("ignores words once dead", () => {
        const dead = createState({ wilted: true, dead: true });
        expect(applyWord(dead, "kind")).toBe(dead);
    });
});

it("does not kill a plant that wilts at 0", () => {
    expect(run(createState(), "harsh", "harsh", "harsh")).toMatchObject({ wilted: true, dead: false });
});

describe("applyPhrase", () => {
    it("totals the points the words were worth and records which came first", () => {
        const result = applyPhrase(createState({ points: 65, wilted: true }), ["harsh", "neutral", "harsh", "kind"]);
        expect(result).toMatchObject({ gained: 1, lost: 10, first: "harsh" });
        expect(result.state.points).toBe(56);
    });

    it("counts a loss even when the score is already 0", () => {
        expect(applyPhrase(createState(), ["harsh"]).lost).toBe(1);
    });

    it("counts nothing after death", () => {
        expect(applyPhrase(createState({ points: 5, wilted: true }), ["harsh", "harsh"]).lost).toBe(5);
    });
});
