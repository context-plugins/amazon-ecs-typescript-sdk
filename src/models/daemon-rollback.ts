import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DaemonRollback = {
  /**
   * The reason the rollback happened. For example, the circuit breaker initiated the rollback
   * operation.
   */
  reason?: string;
  /** The time that the rollback started. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  startedAt?: Date;
  /** The ARN of the daemon revision deployed as part of the rollback. */
  rollbackTargetDaemonRevisionArn?: string;
  /** The capacity providers involved in the rollback. */
  rollbackCapacityProviders?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonRollbackSchema: Schema<DaemonRollback> = s.object<DaemonRollback>(
  {
    reason: s.optional(s.string()),
    startedAt: s.optional(s.dateTime()),
    rollbackTargetDaemonRevisionArn: s.optional(s.string()),
    rollbackCapacityProviders: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
