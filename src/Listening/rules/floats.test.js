import { expect, test } from "vitest";
import { floatsFor } from "./floats";

test("makes one number for a kind phrase", () => {
    expect(floatsFor({ id: 1, gained: 2, lost: 0, first: "kind" })).toEqual([
        { id: "1-gain", text: "+2", tone: "gain", delay: 0, shift: 0 },
    ]);
});

test("sends a mixed phrase in spoken order, one after the other", () => {
    const floats = floatsFor({ id: 2, gained: 1, lost: 5, first: "harsh" });
    expect(floats.map((f) => [f.text, f.delay])).toEqual([["-5", 0], ["+1", 0.4]]);
});

test("makes nothing for a neutral phrase", () => {
    expect(floatsFor({ id: 3, gained: 0, lost: 0, first: null })).toEqual([]);
});
