import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nvidiaMpsAllocationSchema, type NvidiaMpsAllocation } from "./nvidia-mps-allocation.js";

/** Exactly one member is set. */
export type SharingStrategy = {
  nvidiaMps?: NvidiaMpsAllocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sharingStrategySchema: Schema<SharingStrategy> = s.object<SharingStrategy>(
  {
    nvidiaMps: s.optional(s.lazy(() => nvidiaMpsAllocationSchema)),
  },
  { additionalProperties: s.json() },
);
