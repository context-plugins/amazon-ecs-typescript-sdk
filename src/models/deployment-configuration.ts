import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canaryConfigurationSchema, type CanaryConfiguration } from "./canary-configuration.js";
import { deploymentAlarmsSchema, type DeploymentAlarms } from "./deployment-alarms.js";
import {
  deploymentCircuitBreakerSchema,
  type DeploymentCircuitBreaker,
} from "./deployment-circuit-breaker.js";
import {
  deploymentEarlySuccessCriteriaSchema,
  type DeploymentEarlySuccessCriteria,
} from "./deployment-early-success-criteria.js";
import { deploymentLifecycleHookSchema, type DeploymentLifecycleHook } from "./deployment-lifecycle-hook.js";
import { linearConfigurationSchema, type LinearConfiguration } from "./linear-configuration.js";
import { strategySchema, type Strategy } from "./strategy.js";

export type DeploymentConfiguration = {
  deploymentCircuitBreaker?: DeploymentCircuitBreaker;
  /**
   * If a service is using the rolling update (ECS) deployment type, the maximumPercent parameter
   * represents an upper limit on the number of your service's tasks that are allowed in the RUNNING
   * or PENDING state during a deployment, as a percentage of the desiredCount (rounded down to the
   * nearest integer). This parameter enables you to define the deployment batch size. For example,
   * if your service is using the REPLICA service scheduler and has a desiredCount of four tasks and
   * a maximumPercent value of 200%, the scheduler may start four new tasks before stopping the four
   * older tasks (provided that th
   */
  maximumPercent?: number;
  /**
   * If a service is using the rolling update (ECS) deployment type, the minimumHealthyPercent
   * represents a lower limit on the number of your service's tasks that must remain in the RUNNING
   * state during a deployment, as a percentage of the desiredCount (rounded up to the nearest
   * integer). This parameter enables you to deploy without using additional cluster capacity. For
   * example, if your service has a desiredCount of four tasks and a minimumHealthyPercent of 50%,
   * the service scheduler may stop two existing tasks to free up cluster capacity before starting
   * two new tasks. If any tasks are unhealthy a
   */
  minimumHealthyPercent?: number;
  alarms?: DeploymentAlarms;
  /**
   * The deployment strategy for the service. Choose from these valid values: ROLLING - When you
   * create a service which uses the rolling update (ROLLING) deployment strategy, the Amazon ECS
   * service scheduler replaces the currently running tasks with new tasks. The number of tasks that
   * Amazon ECS adds or removes from the service during a rolling update is controlled by the
   * service deployment configuration. BLUE_GREEN - A blue/green deployment strategy (BLUE_GREEN) is
   * a release methodology that reduces downtime and risk by running two identical production
   * environments called blue and green. With Amaz
   */
  strategy?: Strategy;
  /**
   * The time period when both blue and green service revisions are running simultaneously after the
   * production traffic has shifted. You must provide this parameter when you use the BLUE_GREEN
   * deployment strategy.
   */
  bakeTimeInMinutes?: number;
  /**
   * An array of deployment lifecycle hook objects to run custom logic or pause the deployment at
   * specific stages of the deployment lifecycle.
   */
  lifecycleHooks?: DeploymentLifecycleHook[];
  linearConfiguration?: LinearConfiguration;
  canaryConfiguration?: CanaryConfiguration;
  earlySuccessCriteria?: DeploymentEarlySuccessCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentConfigurationSchema: Schema<DeploymentConfiguration> =
  s.object<DeploymentConfiguration>(
    {
      deploymentCircuitBreaker: s.optional(s.lazy(() => deploymentCircuitBreakerSchema)),
      maximumPercent: s.optional(s.int()),
      minimumHealthyPercent: s.optional(s.int()),
      alarms: s.optional(s.lazy(() => deploymentAlarmsSchema)),
      strategy: s.optional(s.lazy(() => strategySchema)),
      bakeTimeInMinutes: s.optional(s.int()),
      lifecycleHooks: s.optional(s.array(s.lazy(() => deploymentLifecycleHookSchema))),
      linearConfiguration: s.optional(s.lazy(() => linearConfigurationSchema)),
      canaryConfiguration: s.optional(s.lazy(() => canaryConfigurationSchema)),
      earlySuccessCriteria: s.optional(s.lazy(() => deploymentEarlySuccessCriteriaSchema)),
    },
    { additionalProperties: s.json() },
  );
