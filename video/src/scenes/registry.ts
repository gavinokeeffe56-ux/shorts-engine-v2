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
import * as XmasCardA from "./first-christmas-card/ScenesA";
import * as XmasCardB from "./first-christmas-card/ScenesB";
import * as EarthriseA from "./earthrise/ScenesA";
import * as EarthriseB from "./earthrise/ScenesB";
import * as MingGiraffeA from "./ming-giraffe/ScenesA";
import * as MingGiraffeB from "./ming-giraffe/ScenesB";
import * as EmuWarA from "./great-emu-war/ScenesA";
import * as EmuWarB from "./great-emu-war/ScenesB";
import * as CacaoA from "./cacao-money/ScenesA";
import * as CacaoB from "./cacao-money/ScenesB";
import * as StinkA from "./great-stink/ScenesA";
import * as StinkB from "./great-stink/ScenesB";
import * as TulipA from "./tulip-mania/ScenesA";
import * as TulipB from "./tulip-mania/ScenesB";
import * as NazcaA from "./nazca-puquios/ScenesA";
import * as NazcaB from "./nazca-puquios/ScenesB";
import * as AshurA from "./ashurbanipal-library/ScenesA";
import * as AshurB from "./ashurbanipal-library/ScenesB";
import * as HevesyA from "./hevesy-nobel-medals/ScenesA";
import * as HevesyB from "./hevesy-nobel-medals/ScenesB";

const modules: Record<string, unknown>[] = [ArmadaA, ArmadaB, MansaMusaA, MansaMusaB, RosettaA, RosettaB, HachikoA, HachikoB, MoaiA, MoaiB, IncaA, IncaB, XmasCardA, XmasCardB, EarthriseA, EarthriseB, MingGiraffeA, MingGiraffeB, EmuWarA, EmuWarB, CacaoA, CacaoB, StinkA, StinkB, TulipA, TulipB, NazcaA, NazcaB, AshurA, AshurB, HevesyA, HevesyB];

export const SCENES: Record<string, React.FC<SceneProps>> = Object.assign(
  {},
  ...modules.map((m) => Object.fromEntries(Object.entries(m).filter(([k, v]) => typeof v === "function" && /^[A-Z]/.test(k)))),
);
