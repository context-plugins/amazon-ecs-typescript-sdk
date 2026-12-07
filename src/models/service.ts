import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  availabilityZoneRebalancingSchema,
  type AvailabilityZoneRebalancing,
} from "./availability-zone-rebalancing.js";
import {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./capacity-provider-strategy-item.js";
import { deploymentConfigurationSchema, type DeploymentConfiguration } from "./deployment-configuration.js";
import { deploymentControllerSchema, type DeploymentController } from "./deployment-controller.js";
import { deploymentSchema, type Deployment } from "./deployment.js";
import { launchTypeServiceSchema, type LaunchTypeService } from "./launch-type-service.js";
import { loadBalancerSchema, type LoadBalancer } from "./load-balancer.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { placementConstraintSchema, type PlacementConstraint } from "./placement-constraint.js";
import { placementStrategySchema, type PlacementStrategy } from "./placement-strategy.js";
import { propagateTagsServiceSchema, type PropagateTagsService } from "./propagate-tags-service.js";
import { resourceManagementTypeSchema, type ResourceManagementType } from "./resource-management-type.js";
import {
  schedulingStrategyServiceSchema,
  type SchedulingStrategyService,
} from "./scheduling-strategy-service.js";
import {
  serviceCurrentRevisionSummarySchema,
  type ServiceCurrentRevisionSummary,
} from "./service-current-revision-summary.js";
import { serviceEventSchema, type ServiceEvent } from "./service-event.js";
import { serviceRegistrySchema, type ServiceRegistry } from "./service-registry.js";
import { tagSchema, type Tag } from "./tag.js";
import { taskSetSchema, type TaskSet } from "./task-set.js";

export type Service = {
  /**
   * The ARN that identifies the service. For more information about the ARN format, see Amazon
   * Resource Name (ARN) in the Amazon ECS Developer Guide.
   */
  serviceArn?: string;
  /**
   * The name of your service. Up to 255 letters (uppercase and lowercase), numbers, underscores,
   * and hyphens are allowed. Service names must be unique within a cluster. However, you can have
   * similarly named services in multiple clusters within a Region or across multiple Regions.
   */
  serviceName?: string;
  /** The Amazon Resource Name (ARN) of the cluster that hosts the service. */
  clusterArn?: string;
  /**
   * A list of Elastic Load Balancing load balancer objects. It contains the load balancer name, the
   * container name, and the container port to access from the load balancer. The container name is
   * as it appears in a container definition.
   */
  loadBalancers?: LoadBalancer[];
  /**
   * The details for the service discovery registries to assign to this service. For more
   * information, see Service Discovery.
   */
  serviceRegistries?: ServiceRegistry[];
  /** The status of the service. The valid values are ACTIVE, DRAINING, or INACTIVE. */
  status?: string;
  /**
   * The desired number of instantiations of the task definition to keep running on the service.
   * This value is specified when the service is created with CreateService , and it can be modified
   * with UpdateService.
   */
  desiredCount?: number;
  /** The number of tasks in the cluster that are in the RUNNING state. */
  runningCount?: number;
  /** The number of tasks in the cluster that are in the PENDING state. */
  pendingCount?: number;
  /**
   * The launch type the service is using. When using the DescribeServices API, this field is
   * omitted if the service was created using a capacity provider strategy.
   */
  launchType?: LaunchTypeService;
  /**
   * The capacity provider strategy the service uses. When using the DescribeServices API, this
   * field is omitted if the service was created using a launch type.
   */
  capacityProviderStrategy?: CapacityProviderStrategyItem[];
  /**
   * The platform version to run your service on. A platform version is only specified for tasks
   * that are hosted on Fargate. If one isn't specified, the LATEST platform version is used. For
   * more information, see Fargate Platform Versions in the Amazon Elastic Container Service
   * Developer Guide.
   */
  platformVersion?: string;
  /**
   * The operating system that your tasks in the service run on. A platform family is specified only
   * for tasks using the Fargate launch type. All tasks that run as part of this service must use
   * the same platformFamily value as the service (for example, LINUX).
   */
  platformFamily?: string;
  /**
   * The task definition to use for tasks in the service. This value is specified when the service
   * is created with CreateService, and it can be modified with UpdateService.
   */
  taskDefinition?: string;
  deploymentConfiguration?: DeploymentConfiguration;
  /**
   * Information about a set of Amazon ECS tasks in either an CodeDeploy or an EXTERNAL deployment.
   * An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are
   * running, and whether the task set serves production traffic.
   */
  taskSets?: TaskSet[];
  /** The current state of deployments for the service. */
  deployments?: Deployment[];
  /**
   * The ARN of the IAM role that's associated with the service. It allows the Amazon ECS container
   * agent to register container instances with an Elastic Load Balancing load balancer.
   */
  roleArn?: string;
  /** The event stream for your service. A maximum of 100 of the latest events are displayed. */
  events?: ServiceEvent[];
  /** The Unix timestamp for the time when the service was created. */
  createdAt?: Date;
  /** The ARN of the current service deployment. */
  currentServiceDeployment?: string;
  /** The list of the service revisions. */
  currentServiceRevisions?: ServiceCurrentRevisionSummary[];
  /** The placement constraints for the tasks in the service. */
  placementConstraints?: PlacementConstraint[];
  /** The placement strategy that determines how tasks for the service are placed. */
  placementStrategy?: PlacementStrategy[];
  networkConfiguration?: NetworkConfiguration;
  /**
   * The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic
   * Load Balancing, VPC Lattice, and container health checks after a task has first started. If
   * your service has more running tasks than desired, unhealthy tasks in the grace period might be
   * stopped to reach the desired count.
   */
  healthCheckGracePeriodSeconds?: number;
  /**
   * The scheduling strategy to use for the service. For more information, see Services. There are
   * two service scheduler strategies available. REPLICA-The replica scheduling strategy places and
   * maintains the desired number of tasks across your cluster. By default, the service scheduler
   * spreads tasks across Availability Zones. You can use task placement strategies and constraints
   * to customize task placement decisions. DAEMON-The daemon scheduling strategy deploys exactly
   * one task on each active container instance. This task meets all of the task placement
   * constraints that you specify in your cluster
   */
  schedulingStrategy?: SchedulingStrategyService;
  deploymentController?: DeploymentController;
  /**
   * The metadata that you apply to the service to help you categorize and organize them. Each tag
   * consists of a key and an optional value. You define bot the key and value. The following basic
   * restrictions apply to tags: Maximum number of tags per resource - 50 For each resource, each
   * tag key must be unique, and each tag key can have only one value. Maximum key length - 128
   * Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your
   * tagging schema is used across multiple services and resources, remember that other services may
   * have restrictions on allowed characters.
   */
  tags?: Tag[];
  /** The principal that created the service. */
  createdBy?: string;
  /**
   * Determines whether to use Amazon ECS managed tags for the tasks in the service. For more
   * information, see Tagging Your Amazon ECS Resources in the Amazon Elastic Container Service
   * Developer Guide.
   */
  enableEcsManagedTags?: boolean;
  /**
   * Determines whether to propagate the tags from the task definition or the service to the task.
   * If no value is specified, the tags aren't propagated.
   */
  propagateTags?: PropagateTagsService;
  /**
   * Determines whether the execute command functionality is turned on for the service. If true, the
   * execute command functionality is turned on for all containers in tasks as part of the service.
   */
  enableExecuteCommand?: boolean;
  /**
   * Indicates whether to use Availability Zone rebalancing for the service. For more information,
   * see Balancing an Amazon ECS service across Availability Zones in the Amazon Elastic Container
   * Service Developer Guide . The default behavior of AvailabilityZoneRebalancing differs between
   * create and update requests: For create service requests, when no value is specified for
   * AvailabilityZoneRebalancing, Amazon ECS defaults the value to ENABLED. For update service
   * requests, when no value is specified for AvailabilityZoneRebalancing, Amazon ECS defaults to
   * the existing service’s AvailabilityZoneRebalanc
   */
  availabilityZoneRebalancing?: AvailabilityZoneRebalancing;
  /**
   * Identifies whether an ECS Service is an Express Service managed by ECS, or managed by the
   * customer. The valid values are ECS and CUSTOMER
   */
  resourceManagementType?: ResourceManagementType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceSchema: Schema<Service> = s.object<Service>(
  {
    serviceArn: s.optional(s.string()),
    serviceName: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    loadBalancers: s.optional(s.array(s.lazy(() => loadBalancerSchema))),
    serviceRegistries: s.optional(s.array(s.lazy(() => serviceRegistrySchema))),
    status: s.optional(s.string()),
    desiredCount: s.optional(s.int()),
    runningCount: s.optional(s.int()),
    pendingCount: s.optional(s.int()),
    launchType: s.optional(s.lazy(() => launchTypeServiceSchema)),
    capacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
    platformVersion: s.optional(s.string()),
    platformFamily: s.optional(s.string()),
    taskDefinition: s.optional(s.string()),
    deploymentConfiguration: s.optional(s.lazy(() => deploymentConfigurationSchema)),
    taskSets: s.optional(s.array(s.lazy(() => taskSetSchema))),
    deployments: s.optional(s.array(s.lazy(() => deploymentSchema))),
    roleArn: s.optional(s.string()),
    events: s.optional(s.array(s.lazy(() => serviceEventSchema))),
    createdAt: s.optional(s.dateTime()),
    currentServiceDeployment: s.optional(s.string()),
    currentServiceRevisions: s.optional(s.array(s.lazy(() => serviceCurrentRevisionSummarySchema))),
    placementConstraints: s.optional(s.array(s.lazy(() => placementConstraintSchema))),
    placementStrategy: s.optional(s.array(s.lazy(() => placementStrategySchema))),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    healthCheckGracePeriodSeconds: s.optional(s.int()),
    schedulingStrategy: s.optional(s.lazy(() => schedulingStrategyServiceSchema)),
    deploymentController: s.optional(s.lazy(() => deploymentControllerSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    createdBy: s.optional(s.string()),
    enableEcsManagedTags: s.optional(s.boolean()),
    propagateTags: s.optional(s.lazy(() => propagateTagsServiceSchema)),
    enableExecuteCommand: s.optional(s.boolean()),
    availabilityZoneRebalancing: s.optional(s.lazy(() => availabilityZoneRebalancingSchema)),
    resourceManagementType: s.optional(s.lazy(() => resourceManagementTypeSchema)),
    _keysMap: {
      enableEcsManagedTags: "enableECSManagedTags",
    },
  },
  { additionalProperties: s.json() },
);
