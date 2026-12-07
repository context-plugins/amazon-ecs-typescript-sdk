import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanaryConfiguration = {
  /**
   * The percentage of production traffic to shift to the new service revision during the canary
   * phase. Valid values are multiples of 0.1 from 0.1 to 100.0. The default value is 5.0.
   */
  canaryPercent?: number;
  /**
   * The amount of time in minutes to wait during the canary phase before shifting the remaining
   * production traffic to the new service revision. Valid values are 0 to 1440 minutes (24 hours).
   * The default value is 10.
   */
  canaryBakeTimeInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryConfigurationSchema: Schema<CanaryConfiguration> = s.object<CanaryConfiguration>(
  {
    canaryPercent: s.optional(s.float64()),
    canaryBakeTimeInMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
