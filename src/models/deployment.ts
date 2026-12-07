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
import { launchTypeDeploymentSchema, type LaunchTypeDeployment } from "./launch-type-deployment.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { rolloutStateSchema, type RolloutState } from "./rollout-state.js";
import {
  serviceConnectConfigurationSchema,
  type ServiceConnectConfiguration,
} from "./service-connect-configuration.js";
import {
  serviceConnectServiceResourceSchema,
  type ServiceConnectServiceResource,
} from "./service-connect-service-resource.js";
import {
  serviceVolumeConfigurationSchema,
  type ServiceVolumeConfiguration,
} from "./service-volume-configuration.js";
import { vpcLatticeConfigurationSchema, type VpcLatticeConfiguration } from "./vpc-lattice-configuration.js";

export type Deployment = {
  /** The ID of the deployment. */
  id?: string;
  /**
   * The status of the deployment. The following describes each state. PRIMARY The most recent
   * deployment of a service. ACTIVE A service deployment that still has running tasks, but are in
   * the process of being replaced with a new PRIMARY deployment. INACTIVE A deployment that has
   * been completely replaced.
   */
  status?: string;
  /** The most recent task definition that was specified for the tasks in the service to use. */
  taskDefinition?: string;
  /**
   * The most recent desired count of tasks that was specified for the service to deploy or
   * maintain.
   */
  desiredCount?: number;
  /** The number of tasks in the deployment that are in the PENDING status. */
  pendingCount?: number;
  /** The number of tasks in the deployment that are in the RUNNING status. */
  runningCount?: number;
  /**
   * The number of consecutively failed tasks in the deployment. A task is considered a failure if
   * the service scheduler can't launch the task, the task doesn't transition to a RUNNING state, or
   * if it fails any of its defined health checks and is stopped. Once a service deployment has one
   * or more successfully running tasks, the failed task count resets to zero and stops being
   * evaluated.
   */
  failedTasks?: number;
  /** The Unix timestamp for the time when the service deployment was created. */
  createdAt?: Date;
  /** The Unix timestamp for the time when the service deployment was last updated. */
  updatedAt?: Date;
  /** The capacity provider strategy that the deployment is using. */
  capacityProviderStrategy?: CapacityProviderStrategyItem[];
  /**
   * The launch type the tasks in the service are using. For more information, see Amazon ECS Launch
   * Types in the Amazon Elastic Container Service Developer Guide.
   */
  launchType?: LaunchTypeDeployment;
  /**
   * The platform version that your tasks in the service run on. A platform version is only
   * specified for tasks using the Fargate launch type. If one isn't specified, the LATEST platform
   * version is used. For more information, see Fargate Platform Versions in the Amazon Elastic
   * Container Service Developer Guide.
   */
  platformVersion?: string;
  /**
   * The operating system that your tasks in the service, or tasks are running on. A platform family
   * is specified only for tasks using the Fargate launch type. All tasks that run as part of this
   * service must use the same platformFamily value as the service, for example, LINUX..
   */
  platformFamily?: string;
  networkConfiguration?: NetworkConfiguration;
  /**
   * The rolloutState of a service is only returned for services that use the rolling update (ECS)
   * deployment type that aren't behind a Classic Load Balancer. The rollout state of the
   * deployment. When a service deployment is started, it begins in an IN_PROGRESS state. When the
   * service reaches a steady state, the deployment transitions to a COMPLETED state. If the service
   * fails to reach a steady state and circuit breaker is turned on, the deployment transitions to a
   * FAILED state. A deployment in FAILED state doesn't launch any new tasks. For more information,
   * see DeploymentCircuitBreaker.
   */
  rolloutState?: RolloutState;
  /** A description of the rollout state of a deployment. */
  rolloutStateReason?: string;
  serviceConnectConfiguration?: ServiceConnectConfiguration;
  /**
   * The list of Service Connect resources that are associated with this deployment. Each list entry
   * maps a discovery name to a Cloud Map service name.
   */
  serviceConnectResources?: ServiceConnectServiceResource[];
  /**
   * The details of the volume that was configuredAtLaunch. You can configure different settings
   * like the size, throughput, volumeType, and ecryption in ServiceManagedEBSVolumeConfiguration.
   * The name of the volume must match the name from the task definition.
   */
  volumeConfigurations?: ServiceVolumeConfiguration[];
  fargateEphemeralStorage?: DeploymentEphemeralStorage;
  /** The VPC Lattice configuration for the service deployment. */
  vpcLatticeConfigurations?: VpcLatticeConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentSchema: Schema<Deployment> = s.object<Deployment>(
  {
    id: s.optional(s.string()),
    status: s.optional(s.string()),
    taskDefinition: s.optional(s.string()),
    desiredCount: s.optional(s.int()),
    pendingCount: s.optional(s.int()),
    runningCount: s.optional(s.int()),
    failedTasks: s.optional(s.int()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    capacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
    launchType: s.optional(s.lazy(() => launchTypeDeploymentSchema)),
    platformVersion: s.optional(s.string()),
    platformFamily: s.optional(s.string()),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    rolloutState: s.optional(s.lazy(() => rolloutStateSchema)),
    rolloutStateReason: s.optional(s.string()),
    serviceConnectConfiguration: s.optional(s.lazy(() => serviceConnectConfigurationSchema)),
    serviceConnectResources: s.optional(s.array(s.lazy(() => serviceConnectServiceResourceSchema))),
    volumeConfigurations: s.optional(s.array(s.lazy(() => serviceVolumeConfigurationSchema))),
    fargateEphemeralStorage: s.optional(s.lazy(() => deploymentEphemeralStorageSchema)),
    vpcLatticeConfigurations: s.optional(s.array(s.lazy(() => vpcLatticeConfigurationSchema))),
  },
  { additionalProperties: s.json() },
);
