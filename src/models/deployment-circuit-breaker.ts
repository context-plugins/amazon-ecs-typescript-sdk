import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thresholdConfigurationSchema, type ThresholdConfiguration } from "./threshold-configuration.js";

export type DeploymentCircuitBreaker = {
  /** Determines whether to use the deployment circuit breaker logic for the service. */
  enable: boolean;
  /**
   * Determines whether to configure Amazon ECS to roll back the service if a service deployment
   * fails. If rollback is on, when a service deployment fails, the service is rolled back to the
   * last deployment that completed successfully.
   */
  rollback: boolean;
  /**
   * Specifies whether the deployment circuit breaker resets its failure count when a task reaches a
   * healthy state. When set to true, a task that reaches a healthy state resets the failure count
   * to 0. When set to false, Amazon ECS does not reset the failure count. The default is true.
   */
  resetOnHealthyTask?: boolean;
  thresholdConfiguration?: ThresholdConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentCircuitBreakerSchema: Schema<DeploymentCircuitBreaker> =
  s.object<DeploymentCircuitBreaker>(
    {
      enable: s.boolean(),
      rollback: s.boolean(),
      resetOnHealthyTask: s.optional(s.boolean()),
      thresholdConfiguration: s.optional(s.lazy(() => thresholdConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
