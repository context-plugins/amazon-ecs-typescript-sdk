import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The dependency condition of the container. The following are the available conditions and their
 * behavior: START - This condition emulates the behavior of links and volumes today. It validates
 * that a dependent container is started before permitting other containers to start. COMPLETE -
 * This condition validates that a dependent container runs to completion (exits) before permitting
 * other containers to start. This can be useful for nonessential containers that run a script and
 * then exit. This condition can't be set on an essential container. SUCCESS - This condition is the
 * same as COMPLETE, but i
 */
export const Condition = {
  Start: "START",
  Complete: "COMPLETE",
  Success: "SUCCESS",
  Healthy: "HEALTHY",
} as const;
export type Condition = (typeof Condition)[keyof typeof Condition] | (string & {});

export const conditionSchema: EnumSchema<Condition> = s.enumOf<Condition>(Condition);
