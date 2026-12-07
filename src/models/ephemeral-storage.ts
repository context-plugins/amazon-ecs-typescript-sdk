import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EphemeralStorage = {
  /**
   * The total amount, in GiB, of ephemeral storage to set for the task. The minimum supported value
   * is 21 GiB and the maximum supported value is 200 GiB.
   */
  sizeInGiB: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemeralStorageSchema: Schema<EphemeralStorage> = s.object<EphemeralStorage>(
  {
    sizeInGiB: s.int(),
  },
  { additionalProperties: s.json() },
);
