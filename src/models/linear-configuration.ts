import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinearConfiguration = {
  /**
   * The percentage of production traffic to shift in each step during a linear deployment. Valid
   * values are multiples of 0.1 from 3.0 to 100.0. The default value is 10.0.
   */
  stepPercent?: number;
  /**
   * The amount of time in minutes to wait between each traffic shifting step during a linear
   * deployment. Valid values are 0 to 1440 minutes (24 hours). The default value is 6. This bake
   * time is not applied after reaching 100 percent traffic.
   */
  stepBakeTimeInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linearConfigurationSchema: Schema<LinearConfiguration> = s.object<LinearConfiguration>(
  {
    stepPercent: s.optional(s.float64()),
    stepBakeTimeInMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
