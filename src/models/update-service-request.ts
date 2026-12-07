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
import { gatewayConnectorSchema, type GatewayConnector } from "./gateway-connector.js";
import { loadBalancerSchema, type LoadBalancer } from "./load-balancer.js";
import { monitoringConfigurationSchema, type MonitoringConfiguration } from "./monitoring-configuration.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { placementConstraintSchema, type PlacementConstraint } from "./placement-constraint.js";
import { placementStrategySchema, type PlacementStrategy } from "./placement-strategy.js";
import {
  propagateTagsUpdateServiceRequestSchema,
  type PropagateTagsUpdateServiceRequest,
} from "./propagate-tags-update-service-request.js";
import {
  serviceConnectConfigurationSchema,
  type ServiceConnectConfiguration,
} from "./service-connect-configuration.js";
import { serviceRegistrySchema, type ServiceRegistry } from "./service-registry.js";
import {
  serviceVolumeConfigurationSchema,
  type ServiceVolumeConfiguration,
} from "./service-volume-configuration.js";
import { vpcLatticeConfigurationSchema, type VpcLatticeConfiguration } from "./vpc-lattice-configuration.js";

export type UpdateServiceRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that your service runs on. If
   * you do not specify a cluster, the default cluster is assumed. You can't change the cluster
   * name.
   */
  cluster?: string;
  /** The name of the service to update. */
  service: string;
  /**
   * The number of instantiations of the task to place and keep running in your service. This
   * parameter doesn't trigger a new service deployment.
   */
  desiredCount?: number;
  /**
   * The family and revision (family:revision) or full ARN of the task definition to run in your
   * service. If a revision is not specified, the latest ACTIVE revision is used. If you modify the
   * task definition with UpdateService, Amazon ECS spawns a task with the new version of the task
   * definition and then stops an old task after the new version is running. This parameter triggers
   * a new service deployment.
   */
  taskDefinition?: string;
  /**
   * The details of a capacity provider strategy. You can set a capacity provider when you create a
   * cluster, run a task, or update a service. If you want to use Amazon ECS Managed Instances, you
   * must use the capacityProviderStrategy request parameter. When you use Fargate, the capacity
   * providers are FARGATE or FARGATE_SPOT. When you use Amazon EC2, the capacity providers are Auto
   * Scaling groups. You can change capacity providers for rolling deployments and blue/green
   * deployments. The following list provides the valid transitions: Update the Fargate launch type
   * to an Auto Scaling group capacity prov
   */
  capacityProviderStrategy?: CapacityProviderStrategyItem[];
  deploymentConfiguration?: DeploymentConfiguration;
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
  networkConfiguration?: NetworkConfiguration;
  /**
   * An array of task placement constraint objects to update the service to use. If no value is
   * specified, the existing placement constraints for the service will remain unchanged. If this
   * value is specified, it will override any existing placement constraints defined for the
   * service. To remove all existing placement constraints, specify an empty array. You can specify
   * a maximum of 10 constraints for each task. This limit includes constraints in the task
   * definition and those specified at runtime. This parameter doesn't trigger a new service
   * deployment.
   */
  placementConstraints?: PlacementConstraint[];
  /**
   * The task placement strategy objects to update the service to use. If no value is specified, the
   * existing placement strategy for the service will remain unchanged. If this value is specified,
   * it will override the existing placement strategy defined for the service. To remove an existing
   * placement strategy, specify an empty object. You can specify a maximum of five strategy rules
   * for each service. This parameter doesn't trigger a new service deployment.
   */
  placementStrategy?: PlacementStrategy[];
  /**
   * The platform version that your tasks in the service run on. A platform version is only
   * specified for tasks using the Fargate launch type. If a platform version is not specified, the
   * LATEST platform version is used. For more information, see Fargate Platform Versions in the
   * Amazon Elastic Container Service Developer Guide. This parameter triggers a new service
   * deployment.
   */
  platformVersion?: string;
  /**
   * Determines whether to force a new deployment of the service. By default, deployments aren't
   * forced. You can use this option to start a new deployment with no service definition changes.
   * For example, you can update a service's tasks to use a newer Docker image with the same
   * image/tag combination (my_image:latest) or to roll Fargate tasks onto a newer platform version.
   */
  forceNewDeployment?: boolean;
  /**
   * The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic
   * Load Balancing, VPC Lattice, and container health checks after a task has first started. If you
   * don't specify a health check grace period value, the default value of 0 is used. If you don't
   * use any of the health checks, then healthCheckGracePeriodSeconds is unused. If your service's
   * tasks take a while to start and respond to health checks, you can specify a health check grace
   * period of up to 2,147,483,647 seconds (about 69 years). During that time, the Amazon ECS
   * service scheduler ignores health che
   */
  healthCheckGracePeriodSeconds?: number;
  deploymentController?: DeploymentController;
  /**
   * If true, this enables execute command functionality on all task containers. If you do not want
   * to override the value that was set when the service was created, you can set this to null when
   * performing this action. This parameter doesn't trigger a new service deployment.
   */
  enableExecuteCommand?: boolean;
  /**
   * Determines whether to turn on Amazon ECS managed tags for the tasks in the service. For more
   * information, see Tagging Your Amazon ECS Resources in the Amazon Elastic Container Service
   * Developer Guide. Only tasks launched after the update will reflect the update. To update the
   * tags on all tasks, set forceNewDeployment to true, so that Amazon ECS starts new tasks with the
   * updated tags. This parameter doesn't trigger a new service deployment.
   */
  enableEcsManagedTags?: boolean;
  /**
   * You must have a service-linked role when you update this property A list of Elastic Load
   * Balancing load balancer objects. It contains the load balancer name, the container name, and
   * the container port to access from the load balancer. The container name is as it appears in a
   * container definition. When you add, update, or remove a load balancer configuration, Amazon ECS
   * starts new tasks with the updated Elastic Load Balancing configuration, and then stops the old
   * tasks when the new tasks are running. For services that use rolling updates, you can add,
   * update, or remove Elastic Load Balancing ta
   */
  loadBalancers?: LoadBalancer[];
  /**
   * Determines whether to propagate the tags from the task definition or the service to the task.
   * If no value is specified, the tags aren't propagated. Only tasks launched after the update will
   * reflect the update. To update the tags on all tasks, set forceNewDeployment to true, so that
   * Amazon ECS starts new tasks with the updated tags. This parameter doesn't trigger a new service
   * deployment.
   */
  propagateTags?: PropagateTagsUpdateServiceRequest;
  /**
   * You must have a service-linked role when you update this property. For more information about
   * the role see the CreateService request parameter role . The details for the service discovery
   * registries to assign to this service. For more information, see Service Discovery. When you
   * add, update, or remove the service registries configuration, Amazon ECS starts new tasks with
   * the updated service registries configuration, and then stops the old tasks when the new tasks
   * are running. You can remove existing serviceRegistries by passing an empty list. This parameter
   * triggers a new service deployment.
   */
  serviceRegistries?: ServiceRegistry[];
  serviceConnectConfiguration?: ServiceConnectConfiguration;
  /**
   * The details of the volume that was configuredAtLaunch. You can configure the size, volumeType,
   * IOPS, throughput, snapshot and encryption in ServiceManagedEBSVolumeConfiguration. The name of
   * the volume must match the name from the task definition. If set to null, no new deployment is
   * triggered. Otherwise, if this configuration differs from the existing one, it triggers a new
   * deployment. This parameter triggers a new service deployment.
   */
  volumeConfigurations?: ServiceVolumeConfiguration[];
  /**
   * An object representing the VPC Lattice configuration for the service being updated. This
   * parameter triggers a new service deployment.
   */
  vpcLatticeConfigurations?: VpcLatticeConfiguration[];
  /**
   * The updated set of gateway connectors that connect the service to a gateway ingress path. A
   * service supports no more than one gateway connector.
   */
  gatewayConnectors?: GatewayConnector[];
  monitoring?: MonitoringConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateServiceRequestSchema: Schema<UpdateServiceRequest> = s.object<UpdateServiceRequest>(
  {
    cluster: s.optional(s.string()),
    service: s.string(),
    desiredCount: s.optional(s.int()),
    taskDefinition: s.optional(s.string()),
    capacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
    deploymentConfiguration: s.optional(s.lazy(() => deploymentConfigurationSchema)),
    availabilityZoneRebalancing: s.optional(s.lazy(() => availabilityZoneRebalancingSchema)),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    placementConstraints: s.optional(s.array(s.lazy(() => placementConstraintSchema))),
    placementStrategy: s.optional(s.array(s.lazy(() => placementStrategySchema))),
    platformVersion: s.optional(s.string()),
    forceNewDeployment: s.optional(s.boolean()),
    healthCheckGracePeriodSeconds: s.optional(s.int()),
    deploymentController: s.optional(s.lazy(() => deploymentControllerSchema)),
    enableExecuteCommand: s.optional(s.boolean()),
    enableEcsManagedTags: s.optional(s.boolean()),
    loadBalancers: s.optional(s.array(s.lazy(() => loadBalancerSchema))),
    propagateTags: s.optional(s.lazy(() => propagateTagsUpdateServiceRequestSchema)),
    serviceRegistries: s.optional(s.array(s.lazy(() => serviceRegistrySchema))),
    serviceConnectConfiguration: s.optional(s.lazy(() => serviceConnectConfigurationSchema)),
    volumeConfigurations: s.optional(s.array(s.lazy(() => serviceVolumeConfigurationSchema))),
    vpcLatticeConfigurations: s.optional(s.array(s.lazy(() => vpcLatticeConfigurationSchema))),
    gatewayConnectors: s.optional(s.array(s.lazy(() => gatewayConnectorSchema))),
    monitoring: s.optional(s.lazy(() => monitoringConfigurationSchema)),
    _keysMap: {
      enableEcsManagedTags: "enableECSManagedTags",
    },
  },
  { additionalProperties: s.json() },
);
