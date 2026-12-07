import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to include burstable performance instance types (T2, T3, T3a, T4g). Set to
 * included to allow burstable instances, excluded to exclude them, or required to use only
 * burstable instances.
 */
export const BurstablePerformance = {
  Included: "included",
  Required: "required",
  Excluded: "excluded",
} as const;
export type BurstablePerformance =
  | (typeof BurstablePerformance)[keyof typeof BurstablePerformance]
  | (string & {});

export const burstablePerformanceSchema: EnumSchema<BurstablePerformance> =
  s.enumOf<BurstablePerformance>(BurstablePerformance);
