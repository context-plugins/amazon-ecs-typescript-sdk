import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricConfiguration = {
  /**
   * The list of metric names to configure. The supported metric names are CPUUtilization and
   * MemoryUtilization.
   */
  metricNames: string[];
  /**
   * The resolution, in seconds, at which to collect the metrics. The valid values are 20 and 60.
   */
  resolutionSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricConfigurationSchema: Schema<MetricConfiguration> = s.object<MetricConfiguration>(
  {
    metricNames: s.array(s.string()),
    resolutionSeconds: s.int(),
  },
  { additionalProperties: s.json() },
);
