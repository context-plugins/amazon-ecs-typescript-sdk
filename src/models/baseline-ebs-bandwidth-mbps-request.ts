import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BaselineEbsBandwidthMbpsRequest = {
  /**
   * The minimum baseline Amazon EBS bandwidth in Mbps. Instance types with lower Amazon EBS
   * bandwidth are excluded from selection.
   */
  min?: number;
  /**
   * The maximum baseline Amazon EBS bandwidth in Mbps. Instance types with higher Amazon EBS
   * bandwidth are excluded from selection.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baselineEbsBandwidthMbpsRequestSchema: Schema<BaselineEbsBandwidthMbpsRequest> =
  s.object<BaselineEbsBandwidthMbpsRequest>(
    {
      min: s.optional(s.int()),
      max: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
