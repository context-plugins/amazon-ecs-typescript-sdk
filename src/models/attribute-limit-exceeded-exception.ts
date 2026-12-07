import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributeLimitExceededException = {
  /** Message that describes the cause of the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeLimitExceededExceptionSchema: Schema<AttributeLimitExceededException> =
  s.object<AttributeLimitExceededException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
