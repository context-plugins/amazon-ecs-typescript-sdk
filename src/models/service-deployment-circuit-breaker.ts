import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusServiceDeploymentCircuitBreakerSchema,
  type StatusServiceDeploymentCircuitBreaker,
} from "./status-service-deployment-circuit-breaker.js";

export type ServiceDeploymentCircuitBreaker = {
  /**
   * The circuit breaker status. Amazon ECS is not using the circuit breaker for service deployment
   * failures when the status is DISABLED.
   */
  status?: StatusServiceDeploymentCircuitBreaker;
  /** The number of times the circuit breaker detected a service deploymeny failure. */
  failureCount?: number;
  /**
   * The threshhold which determines that the service deployment failed. The deployment circuit
   * breaker calculates the threshold value, and then uses the value to determine when to move the
   * deployment to a FAILED state. The deployment circuit breaker has a minimum threshold of 3 and a
   * maximum threshold of 200. and uses the values in the following formula to determine the
   * deployment failure. 0.5 * desired task count
   */
  threshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceDeploymentCircuitBreakerSchema: Schema<ServiceDeploymentCircuitBreaker> =
  s.object<ServiceDeploymentCircuitBreaker>(
    {
      status: s.optional(s.lazy(() => statusServiceDeploymentCircuitBreakerSchema)),
      failureCount: s.optional(s.int()),
      threshold: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
