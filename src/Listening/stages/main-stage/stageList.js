import SeedStage from "../seed-stage/SeedStage";
import SproutStage from "../sprout-stage/SproutStage";
import SmallPlantStage from "../small-plant-stage/SmallPlantStage";
import FloweringStage from "../flowering-stage/FloweringStage";
import ThrivingStage from "../thriving-stage/ThrivingStage";

// Lowest score first. A plant is in the last stage whose `startsAt` it reached.
export const STAGES = [
    { id: "seed", name: "Seed", startsAt: 0, Component: SeedStage },
    { id: "sprout", name: "Sprout", startsAt: 20, Component: SproutStage },
    { id: "smallPlant", name: "Small Plant", startsAt: 40, Component: SmallPlantStage },
    { id: "flowering", name: "Flowering", startsAt: 60, Component: FloweringStage },
    { id: "thriving", name: "Thriving", startsAt: 80, Component: ThrivingStage },
];

// Returns the stage (one item from STAGES) for a score from 0 to 100.
export function getStage(points) {
    let currentStage = STAGES[0];
    for (const stage of STAGES) {
        if (points >= stage.startsAt) {
            currentStage = stage;
        }
    }
    return currentStage;
}

// A message for when the score moves into another stage, or "" if it doesn't.
export function describeStageChange(beforePoints, afterPoints) {
    const before = getStage(beforePoints);
    const after = getStage(afterPoints);
    if (before === after) return "";
    const verb = after.startsAt > before.startsAt ? "grew" : "dropped";
    return `Your plant ${verb} from ${before.name} to ${after.name}`;
}
