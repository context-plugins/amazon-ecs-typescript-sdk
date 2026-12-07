import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VCpuCountRangeRequest = {
  /**
   * The minimum number of vCPUs. Instance types with fewer vCPUs than this value are excluded from
   * selection.
   */
  min: number;
  /**
   * The maximum number of vCPUs. Instance types with more vCPUs than this value are excluded from
   * selection.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vCpuCountRangeRequestSchema: Schema<VCpuCountRangeRequest> = s.object<VCpuCountRangeRequest>(
  {
    min: s.int(),
    max: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
