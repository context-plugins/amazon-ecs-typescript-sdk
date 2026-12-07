import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BlockedExceptionError = {
  /** Message that describes the cause of the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockedExceptionErrorSchema: Schema<BlockedExceptionError> = s.object<BlockedExceptionError>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
