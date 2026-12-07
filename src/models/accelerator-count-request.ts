import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceleratorCountRequest = {
  /**
   * The minimum number of accelerators. Instance types with fewer accelerators are excluded from
   * selection.
   */
  min?: number;
  /**
   * The maximum number of accelerators. Instance types with more accelerators are excluded from
   * selection.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceleratorCountRequestSchema: Schema<AcceleratorCountRequest> =
  s.object<AcceleratorCountRequest>(
    {
      min: s.optional(s.int()),
      max: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
