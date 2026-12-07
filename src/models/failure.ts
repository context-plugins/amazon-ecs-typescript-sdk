import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Failure = {
  /** The Amazon Resource Name (ARN) of the failed resource. */
  arn?: string;
  /** The reason for the failure. */
  reason?: string;
  /** The details of the failure. */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureSchema: Schema<Failure> = s.object<Failure>(
  {
    arn: s.optional(s.string()),
    reason: s.optional(s.string()),
    detail: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
