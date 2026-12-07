import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type ManagedScaling = {
  /** Determines whether to use managed scaling for the capacity provider. */
  status?: Status;
  /**
   * The target capacity utilization as a percentage for the capacity provider. The specified value
   * must be greater than 0 and less than or equal to 100. For example, if you want the capacity
   * provider to maintain 10% spare capacity, then that means the utilization is 90%, so use a
   * targetCapacity of 90. The default value of 100 percent results in the Amazon EC2 instances in
   * your Auto Scaling group being completely used.
   */
  targetCapacity?: number;
  /**
   * The minimum number of Amazon EC2 instances that Amazon ECS will scale out at one time. The
   * scale in process is not affected by this parameter If this parameter is omitted, the default
   * value of 1 is used. When additional capacity is required, Amazon ECS will scale up the minimum
   * scaling step size even if the actual demand is less than the minimum scaling step size.
   */
  minimumScalingStepSize?: number;
  /**
   * The maximum number of Amazon EC2 instances that Amazon ECS will scale out at one time. If this
   * parameter is omitted, the default value of 10000 is used.
   */
  maximumScalingStepSize?: number;
  /**
   * The period of time, in seconds, after a newly launched Amazon EC2 instance can contribute to
   * CloudWatch metrics for Auto Scaling group. If this parameter is omitted, the default value of
   * 300 seconds is used.
   */
  instanceWarmupPeriod?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedScalingSchema: Schema<ManagedScaling> = s.object<ManagedScaling>(
  {
    status: s.optional(s.lazy(() => statusSchema)),
    targetCapacity: s.optional(s.int()),
    minimumScalingStepSize: s.optional(s.int()),
    maximumScalingStepSize: s.optional(s.int()),
    instanceWarmupPeriod: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
