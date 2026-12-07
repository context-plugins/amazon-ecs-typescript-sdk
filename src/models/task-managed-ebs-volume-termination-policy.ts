import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskManagedEbsVolumeTerminationPolicy = {
  /**
   * Indicates whether the volume should be deleted on when the task stops. If a value of true is
   * specified, Amazon ECS deletes the Amazon EBS volume on your behalf when the task goes into the
   * STOPPED state. If no value is specified, the default value is true is used. When set to false,
   * Amazon ECS leaves the volume in your account.
   */
  deleteOnTermination: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskManagedEbsVolumeTerminationPolicySchema: Schema<TaskManagedEbsVolumeTerminationPolicy> =
  s.object<TaskManagedEbsVolumeTerminationPolicy>(
    {
      deleteOnTermination: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
