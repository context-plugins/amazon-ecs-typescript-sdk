import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action Amazon ECS takes when the lifecycle hook times out. Valid values are CONTINUE and
 * ROLLBACK.
 */
export const TimeoutAction = {
  Rollback: "ROLLBACK",
  Continue: "CONTINUE",
} as const;
export type TimeoutAction = (typeof TimeoutAction)[keyof typeof TimeoutAction] | (string & {});

export const timeoutActionSchema: EnumSchema<TimeoutAction> = s.enumOf<TimeoutAction>(TimeoutAction);
