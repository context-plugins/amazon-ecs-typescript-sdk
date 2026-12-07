import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The circuit breaker status. Amazon ECS is not using the circuit breaker for service deployment
 * failures when the status is DISABLED.
 */
export const StatusServiceDeploymentCircuitBreaker = {
  Triggered: "TRIGGERED",
  Monitoring: "MONITORING",
  MonitoringComplete: "MONITORING_COMPLETE",
  Disabled: "DISABLED",
} as const;
export type StatusServiceDeploymentCircuitBreaker =
  | (typeof StatusServiceDeploymentCircuitBreaker)[keyof typeof StatusServiceDeploymentCircuitBreaker]
  | (string & {});

export const statusServiceDeploymentCircuitBreakerSchema: EnumSchema<StatusServiceDeploymentCircuitBreaker> =
  s.enumOf<StatusServiceDeploymentCircuitBreaker>(StatusServiceDeploymentCircuitBreaker);
