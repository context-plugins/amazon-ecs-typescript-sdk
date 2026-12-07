import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action Amazon ECS takes when the lifecycle hook times out. Valid values are: CONTINUE -
 * Proceeds the deployment to the next lifecycle stage. ROLLBACK - Rolls back the deployment to the
 * previous service revision. Default: ROLLBACK
 */
export const Action = {
  Rollback: "ROLLBACK",
  Continue: "CONTINUE",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
