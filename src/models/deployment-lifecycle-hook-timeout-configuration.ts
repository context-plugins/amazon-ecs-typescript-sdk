import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type DeploymentLifecycleHookTimeoutConfiguration = {
  /**
   * The number of minutes Amazon ECS waits for the lifecycle hook to complete before taking the
   * timeout action. Default: 1440 (24 hours)
   */
  timeoutInMinutes?: number;
  /**
   * The action Amazon ECS takes when the lifecycle hook times out. Valid values are: CONTINUE -
   * Proceeds the deployment to the next lifecycle stage. ROLLBACK - Rolls back the deployment to
   * the previous service revision. Default: ROLLBACK
   */
  action?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentLifecycleHookTimeoutConfigurationSchema: Schema<DeploymentLifecycleHookTimeoutConfiguration> =
  s.object<DeploymentLifecycleHookTimeoutConfiguration>(
    {
      timeoutInMinutes: s.optional(s.int()),
      action: s.optional(s.lazy(() => actionSchema)),
    },
    { additionalProperties: s.json() },
  );
