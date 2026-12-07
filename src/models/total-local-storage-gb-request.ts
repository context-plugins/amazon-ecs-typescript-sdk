import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TotalLocalStorageGbRequest = {
  /**
   * The minimum total local storage in GB. Instance types with less local storage are excluded from
   * selection.
   */
  min?: number;
  /**
   * The maximum total local storage in GB. Instance types with more local storage are excluded from
   * selection.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const totalLocalStorageGbRequestSchema: Schema<TotalLocalStorageGbRequest> =
  s.object<TotalLocalStorageGbRequest>(
    {
      min: s.optional(s.float64()),
      max: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
