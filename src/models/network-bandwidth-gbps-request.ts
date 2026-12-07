import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkBandwidthGbpsRequest = {
  /**
   * The minimum network bandwidth in Gbps. Instance types with lower network bandwidth are excluded
   * from selection.
   */
  min?: number;
  /**
   * The maximum network bandwidth in Gbps. Instance types with higher network bandwidth are
   * excluded from selection.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkBandwidthGbpsRequestSchema: Schema<NetworkBandwidthGbpsRequest> =
  s.object<NetworkBandwidthGbpsRequest>(
    {
      min: s.optional(s.float64()),
      max: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
