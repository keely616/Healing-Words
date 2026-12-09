import { expect, test } from "vitest";
import { describeSession } from "./sessionMessage";

test("reports a gain, a loss and no change", () => {
    expect(describeSession(7)).toBe("Your words gained 7 points");
    expect(describeSession(1)).toBe("Your words gained 1 point");
    expect(describeSession(-5)).toBe("Your words cost 5 points");
    expect(describeSession(0)).toBe("Your plant stayed the same");
});
