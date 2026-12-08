import { describe, expect, it } from "vitest";
import { describeStageChange, getStage } from "./stageList";

describe("getStage", () => {
    it.each([
        [0, "seed"], [19, "seed"],
        [20, "sprout"], [39, "sprout"],
        [40, "smallPlant"], [59, "smallPlant"],
        [60, "flowering"], [79, "flowering"],
        [80, "thriving"], [100, "thriving"],
    ])("%i points is %s", (points, id) => {
        expect(getStage(points).id).toBe(id);
    });
});

describe("describeStageChange", () => {
    it("names growth and drops, and is empty otherwise", () => {
        expect(describeStageChange(19, 20)).toBe("Your plant grew from Seed to Sprout");
        expect(describeStageChange(60, 55)).toBe("Your plant dropped from Flowering to Small Plant");
        expect(describeStageChange(21, 25)).toBe("");
    });
});
