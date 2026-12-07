import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoScalingMetricSchema, type AutoScalingMetric } from "./auto-scaling-metric.js";

export type ExpressGatewayScalingTarget = {
  /** The minimum number of tasks to run in the Express service. */
  minTaskCount?: number;
  /** The maximum number of tasks to run in the Express service. */
  maxTaskCount?: number;
  /**
   * The metric used for auto-scaling decisions. The default metric used for an Express service is
   * CPUUtilization.
   */
  autoScalingMetric?: AutoScalingMetric;
  /**
   * The target value for the auto-scaling metric. The default value for an Express service is 60.
   */
  autoScalingTargetValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressGatewayScalingTargetSchema: Schema<ExpressGatewayScalingTarget> =
  s.object<ExpressGatewayScalingTarget>(
    {
      minTaskCount: s.optional(s.int()),
      maxTaskCount: s.optional(s.int()),
      autoScalingMetric: s.optional(s.lazy(() => autoScalingMetricSchema)),
      autoScalingTargetValue: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
