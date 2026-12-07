import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of auto repair actions for the capacity provider. When set to ENABLED, Amazon ECS
 * automatically replaces container instances with an IMPAIRED health status. When set to DISABLED,
 * Amazon ECS still monitors container instance health but does not automatically replace impaired
 * instances.
 */
export const ActionsStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ActionsStatus = (typeof ActionsStatus)[keyof typeof ActionsStatus] | (string & {});

export const actionsStatusSchema: EnumSchema<ActionsStatus> = s.enumOf<ActionsStatus>(ActionsStatus);
