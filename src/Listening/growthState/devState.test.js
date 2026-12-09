import { expect, it } from "vitest";
import { parseDevState } from "./devState";

it("reads points and wilted from the address", () => {
    expect(parseDevState("?points=65&wilted=1")).toMatchObject({ points: 65, wilted: true });
});

it("falls back to a fresh seed and clamps bad values", () => {
    expect(parseDevState("")).toMatchObject({ points: 0, wilted: false });
    expect(parseDevState("?points=abc").points).toBe(0);
    expect(parseDevState("?points=500").points).toBe(100);
});
