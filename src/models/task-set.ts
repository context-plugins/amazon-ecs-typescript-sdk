import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./capacity-provider-strategy-item.js";
import {
  deploymentEphemeralStorageSchema,
  type DeploymentEphemeralStorage,
} from "./deployment-ephemeral-storage.js";
import { launchTypeTaskSetSchema, type LaunchTypeTaskSet } from "./launch-type-task-set.js";
import { loadBalancerSchema, type LoadBalancer } from "./load-balancer.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { scaleSchema, type Scale } from "./scale.js";
import { serviceRegistrySchema, type ServiceRegistry } from "./service-registry.js";
import { stabilityStatusSchema, type StabilityStatus } from "./stability-status.js";
import { tagSchema, type Tag } from "./tag.js";

export type TaskSet = {
  /** The ID of the task set. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the task set. */
  taskSetArn?: string;
  /** The Amazon Resource Name (ARN) of the service the task set exists in. */
  serviceArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the cluster that the service that hosts the task set exists
   * in.
   */
  clusterArn?: string;
  /**
   * The tag specified when a task set is started. If an CodeDeploy deployment created the task set,
   * the startedBy parameter is CODE_DEPLOY. If an external deployment created the task set, the
   * startedBy field isn't used.
   */
  startedBy?: string;
  /**
   * The external ID associated with the task set. If an CodeDeploy deployment created a task set,
   * the externalId parameter contains the CodeDeploy deployment ID. If a task set is created for an
   * external deployment and is associated with a service discovery registry, the externalId
   * parameter contains the ECS_TASK_SET_EXTERNAL_ID Cloud Map attribute.
   */
  externalId?: string;
  /**
   * The status of the task set. The following describes each state. PRIMARY The task set is serving
   * production traffic. ACTIVE The task set isn't serving production traffic. DRAINING The tasks in
   * the task set are being stopped, and their corresponding targets are being deregistered from
   * their target group.
   */
  status?: string;
  /** The task definition that the task set is using. */
  taskDefinition?: string;
  /**
   * The computed desired count for the task set. This is calculated by multiplying the service's
   * desiredCount by the task set's scale percentage. The result is always rounded up. For example,
   * if the computed desired count is 1.2, it rounds up to 2 tasks.
   */
  computedDesiredCount?: number;
  /**
   * The number of tasks in the task set that are in the PENDING status during a deployment. A task
   * in the PENDING state is preparing to enter the RUNNING state. A task set enters the PENDING
   * status when it launches for the first time or when it's restarted after being in the STOPPED
   * state.
   */
  pendingCount?: number;
  /**
   * The number of tasks in the task set that are in the RUNNING status during a deployment. A task
   * in the RUNNING state is running and ready for use.
   */
  runningCount?: number;
  /** The Unix timestamp for the time when the task set was created. */
  createdAt?: Date;
  /** The Unix timestamp for the time when the task set was last updated. */
  updatedAt?: Date;
  /**
   * The launch type the tasks in the task set are using. For more information, see Amazon ECS
   * launch types in the Amazon Elastic Container Service Developer Guide.
   */
  launchType?: LaunchTypeTaskSet;
  /** The capacity provider strategy that are associated with the task set. */
  capacityProviderStrategy?: CapacityProviderStrategyItem[];
  /**
   * The Fargate platform version where the tasks in the task set are running. A platform version is
   * only specified for tasks run on Fargate. For more information, see Fargate platform versions in
   * the Amazon Elastic Container Service Developer Guide.
   */
  platformVersion?: string;
  /**
   * The operating system that your tasks in the set are running on. A platform family is specified
   * only for tasks that use the Fargate launch type. All tasks in the set must have the same value.
   */
  platformFamily?: string;
  networkConfiguration?: NetworkConfiguration;
  /** Details on a load balancer that are used with a task set. */
  loadBalancers?: LoadBalancer[];
  /**
   * The details for the service discovery registries to assign to this task set. For more
   * information, see Service discovery.
   */
  serviceRegistries?: ServiceRegistry[];
  scale?: Scale;
  /**
   * The stability status. This indicates whether the task set has reached a steady state. If the
   * following conditions are met, the task set are in STEADY_STATE: The task runningCount is equal
   * to the computedDesiredCount. The pendingCount is 0. There are no tasks that are running on
   * container instances in the DRAINING status. All tasks are reporting a healthy status from the
   * load balancers, service discovery, and container health checks. If any of those conditions
   * aren't met, the stability status returns STABILIZING.
   */
  stabilityStatus?: StabilityStatus;
  /** The Unix timestamp for the time when the task set stability status was retrieved. */
  stabilityStatusAt?: Date;
  /**
   * The metadata that you apply to the task set to help you categorize and organize them. Each tag
   * consists of a key and an optional value. You define both. The following basic restrictions
   * apply to tags: Maximum number of tags per resource - 50 For each resource, each tag key must be
   * unique, and each tag key can have only one value. Maximum key length - 128 Unicode characters
   * in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your tagging schema is used
   * across multiple services and resources, remember that other services may have restrictions on
   * allowed characters. Generally allow
   */
  tags?: Tag[];
  fargateEphemeralStorage?: DeploymentEphemeralStorage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskSetSchema: Schema<TaskSet> = s.object<TaskSet>(
  {
    id: s.optional(s.string()),
    taskSetArn: s.optional(s.string()),
    serviceArn: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    startedBy: s.optional(s.string()),
    externalId: s.optional(s.string()),
    status: s.optional(s.string()),
    taskDefinition: s.optional(s.string()),
    computedDesiredCount: s.optional(s.int()),
    pendingCount: s.optional(s.int()),
    runningCount: s.optional(s.int()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    launchType: s.optional(s.lazy(() => launchTypeTaskSetSchema)),
    capacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
    platformVersion: s.optional(s.string()),
    platformFamily: s.optional(s.string()),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    loadBalancers: s.optional(s.array(s.lazy(() => loadBalancerSchema))),
    serviceRegistries: s.optional(s.array(s.lazy(() => serviceRegistrySchema))),
    scale: s.optional(s.lazy(() => scaleSchema)),
    stabilityStatus: s.optional(s.lazy(() => stabilityStatusSchema)),
    stabilityStatusAt: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    fargateEphemeralStorage: s.optional(s.lazy(() => deploymentEphemeralStorageSchema)),
  },
  { additionalProperties: s.json() },
);
