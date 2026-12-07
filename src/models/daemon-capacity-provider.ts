import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DaemonCapacityProvider = {
  /** The Amazon Resource Name (ARN) of the capacity provider. */
  arn?: string;
  /** The number of daemon tasks running on this capacity provider. */
  runningCount?: number;
  /**
   * The number of instances on this capacity provider that are running without the daemon task.
   * This applies to daemons that aren't critical, where the instance remains available for your
   * other tasks even if the daemon task can't start or stops. These instances aren't included in
   * runningCount.
   */
  withoutDaemonCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonCapacityProviderSchema: Schema<DaemonCapacityProvider> = s.object<DaemonCapacityProvider>(
  {
    arn: s.optional(s.string()),
    runningCount: s.optional(s.int()),
    withoutDaemonCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
