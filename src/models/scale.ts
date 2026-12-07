import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type Scale = {
  /**
   * The value, specified as a percent total of a service's desiredCount, to scale the task set.
   * Accepted values are numbers between 0 and 100.
   */
  value?: number;
  /** The unit of measure for the scale value. */
  unit?: Unit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scaleSchema: Schema<Scale> = s.object<Scale>(
  {
    value: s.optional(s.float64()),
    unit: s.optional(s.lazy(() => unitSchema)),
  },
  { additionalProperties: s.json() },
);
