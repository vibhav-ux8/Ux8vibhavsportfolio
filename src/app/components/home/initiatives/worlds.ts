import type { InitiativeId } from "../../../data/independentInitiatives";
import type { World } from "./stage";
import { dharmic } from "./dharmic";
import { srujanalaya } from "./srujanalaya";
import { svadharma } from "./svadharma";

export { createStage } from "./stage";
export const WORLDS: Record<InitiativeId, World> = { dharmic, srujanalaya, svadharma };
