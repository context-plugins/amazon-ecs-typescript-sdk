import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionsStatusSchema, type ActionsStatus } from "./actions-status.js";

export type AutoRepairConfiguration = {
  /**
   * The status of auto repair actions for the capacity provider. When set to ENABLED, Amazon ECS
   * automatically replaces container instances with an IMPAIRED health status. When set to
   * DISABLED, Amazon ECS still monitors container instance health but does not automatically
   * replace impaired instances.
   */
  actionsStatus?: ActionsStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoRepairConfigurationSchema: Schema<AutoRepairConfiguration> =
  s.object<AutoRepairConfiguration>(
    {
      actionsStatus: s.optional(s.lazy(() => actionsStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
