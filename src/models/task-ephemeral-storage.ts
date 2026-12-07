import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskEphemeralStorage = {
  /**
   * The total amount, in GiB, of the ephemeral storage to set for the task. The minimum supported
   * value is 20 GiB and the maximum supported value is 200 GiB.
   */
  sizeInGiB?: number;
  /** Specify an Key Management Service key ID to encrypt the ephemeral storage for the task. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskEphemeralStorageSchema: Schema<TaskEphemeralStorage> = s.object<TaskEphemeralStorage>(
  {
    sizeInGiB: s.optional(s.int()),
    kmsKeyId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
