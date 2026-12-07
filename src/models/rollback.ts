import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rollback = {
  /**
   * The reason the rollback happened. For example, the circuit breaker initiated the rollback
   * operation.
   */
  reason?: string;
  /** Time time that the rollback started. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  startedAt?: Date;
  /** The ARN of the service revision deployed as part of the rollback. */
  serviceRevisionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackSchema: Schema<Rollback> = s.object<Rollback>(
  {
    reason: s.optional(s.string()),
    startedAt: s.optional(s.dateTime()),
    serviceRevisionArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
