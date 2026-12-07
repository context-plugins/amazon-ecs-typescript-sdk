import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemoryMiBRequest = {
  /**
   * The minimum amount of memory in MiB. Instance types with less memory than this value are
   * excluded from selection.
   */
  min: number;
  /**
   * The maximum amount of memory in MiB. Instance types with more memory than this value are
   * excluded from selection.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryMiBRequestSchema: Schema<MemoryMiBRequest> = s.object<MemoryMiBRequest>(
  {
    min: s.int(),
    max: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
