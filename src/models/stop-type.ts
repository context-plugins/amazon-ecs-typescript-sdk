import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How you want Amazon ECS to stop the service. The valid values are ROLLBACK. */
export const StopType = {
  Abort: "ABORT",
  Rollback: "ROLLBACK",
} as const;
export type StopType = (typeof StopType)[keyof typeof StopType] | (string & {});

export const stopTypeSchema: EnumSchema<StopType> = s.enumOf<StopType>(StopType);
