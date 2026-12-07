import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric used for auto-scaling decisions. The default metric used for an Express service is
 * CPUUtilization.
 */
export const AutoScalingMetric = {
  AverageCpu: "AVERAGE_CPU",
  AverageMemory: "AVERAGE_MEMORY",
  RequestCountPerTarget: "REQUEST_COUNT_PER_TARGET",
} as const;
export type AutoScalingMetric = (typeof AutoScalingMetric)[keyof typeof AutoScalingMetric] | (string & {});

export const autoScalingMetricSchema: EnumSchema<AutoScalingMetric> =
  s.enumOf<AutoScalingMetric>(AutoScalingMetric);
