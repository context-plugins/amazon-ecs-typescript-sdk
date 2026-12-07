import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DaemonDeploymentCapacityProvider = {
  /** The Amazon Resource Name (ARN) of the capacity provider. */
  arn?: string;
  /** The number of instances running daemon tasks on this capacity provider. */
  runningInstanceCount?: number;
  /**
   * The number of instances on this capacity provider that are running without the daemon task.
   * This applies to daemons that aren't critical, where the instance remains available for your
   * other tasks even if the daemon task can't start or stops. These instances aren't included in
   * runningInstanceCount.
   */
  withoutDaemonInstanceCount?: number;
  /** The number of instances being drained on this capacity provider during the deployment. */
  drainingInstanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonDeploymentCapacityProviderSchema: Schema<DaemonDeploymentCapacityProvider> =
  s.object<DaemonDeploymentCapacityProvider>(
    {
      arn: s.optional(s.string()),
      runningInstanceCount: s.optional(s.int()),
      withoutDaemonInstanceCount: s.optional(s.int()),
      drainingInstanceCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
