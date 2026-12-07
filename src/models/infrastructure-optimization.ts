import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InfrastructureOptimization = {
  /**
   * This parameter defines the number of seconds Amazon ECS Managed Instances waits before
   * optimizing EC2 instances that have become idle or underutilized. A longer delay increases the
   * likelihood of placing new tasks on idle or underutilized instances instances, reducing startup
   * time. A shorter delay helps reduce infrastructure costs by optimizing idle or underutilized
   * instances,instances more quickly. Valid values are: null - Uses the default optimization
   * behavior. -1 - Disables automatic infrastructure optimization. A value between 0 and 3600
   * (inclusive) - Specifies the number of seconds to wait
   */
  scaleInAfter?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const infrastructureOptimizationSchema: Schema<InfrastructureOptimization> =
  s.object<InfrastructureOptimization>(
    {
      scaleInAfter: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
