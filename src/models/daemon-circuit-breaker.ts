import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDaemonCircuitBreakerSchema,
  type StatusDaemonCircuitBreaker,
} from "./status-daemon-circuit-breaker.js";

export type DaemonCircuitBreaker = {
  /** The number of times the circuit breaker detected a daemon deployment failure. */
  failureCount?: number;
  /**
   * The circuit breaker status. Amazon ECS is not using the circuit breaker for daemon deployment
   * failures when the status is DISABLED.
   */
  status?: StatusDaemonCircuitBreaker;
  /** The threshold which determines that the daemon deployment failed. */
  threshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonCircuitBreakerSchema: Schema<DaemonCircuitBreaker> = s.object<DaemonCircuitBreaker>(
  {
    failureCount: s.optional(s.int()),
    status: s.optional(s.lazy(() => statusDaemonCircuitBreakerSchema)),
    threshold: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
