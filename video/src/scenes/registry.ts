// Every scene an episode can use, by name. Each episode's scenes live in their own
// folder (scenes/<episode>/) and are added here with one import line; scenes are
// reusable across episodes (a storyboard can use any name below).
import type React from "react";
import type {SceneProps} from "./armada/kit";
import * as ArmadaA from "./armada/ScenesA";
import * as ArmadaB from "./armada/ScenesB";
import * as MansaMusaA from "./mansa-musa/ScenesA";
import * as MansaMusaB from "./mansa-musa/ScenesB";
import * as RosettaA from "./rosetta-stone/ScenesA";
import * as RosettaB from "./rosetta-stone/ScenesB";
import * as HachikoA from "./hachiko/ScenesA";
import * as HachikoB from "./hachiko/ScenesB";
import * as MoaiA from "./moai-walked/ScenesA";
import * as MoaiB from "./moai-walked/ScenesB";
import * as IncaA from "./inca-chasqui/ScenesA";
import * as IncaB from "./inca-chasqui/ScenesB";

const modules: Record<string, unknown>[] = [ArmadaA, ArmadaB, MansaMusaA, MansaMusaB, RosettaA, RosettaB, HachikoA, HachikoB, MoaiA, MoaiB, IncaA, IncaB];

export const SCENES: Record<string, React.FC<SceneProps>> = Object.assign(
  {},
  ...modules.map((m) => Object.fromEntries(Object.entries(m).filter(([k, v]) => typeof v === "function" && /^[A-Z]/.test(k)))),
);
