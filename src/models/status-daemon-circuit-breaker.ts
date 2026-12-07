import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The circuit breaker status. Amazon ECS is not using the circuit breaker for daemon deployment
 * failures when the status is DISABLED.
 */
export const StatusDaemonCircuitBreaker = {
  Triggered: "TRIGGERED",
  Monitoring: "MONITORING",
  MonitoringComplete: "MONITORING_COMPLETE",
  Disabled: "DISABLED",
} as const;
export type StatusDaemonCircuitBreaker =
  | (typeof StatusDaemonCircuitBreaker)[keyof typeof StatusDaemonCircuitBreaker]
  | (string & {});

export const statusDaemonCircuitBreakerSchema: EnumSchema<StatusDaemonCircuitBreaker> =
  s.enumOf<StatusDaemonCircuitBreaker>(StatusDaemonCircuitBreaker);
