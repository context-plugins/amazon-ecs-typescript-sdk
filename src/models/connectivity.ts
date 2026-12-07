import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The connectivity status of a task. */
export const Connectivity = {
  Connected: "CONNECTED",
  Disconnected: "DISCONNECTED",
} as const;
export type Connectivity = (typeof Connectivity)[keyof typeof Connectivity] | (string & {});

export const connectivitySchema: EnumSchema<Connectivity> = s.enumOf<Connectivity>(Connectivity);
