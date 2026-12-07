import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./capacity-provider-strategy-item.js";
import {
  launchTypeAmazonEc2ContainerServiceTaskSetApiSchema,
  type LaunchTypeAmazonEc2ContainerServiceTaskSetApi,
} from "./launch-type-amazon-ec2-container-service-task-set-api.js";
import { loadBalancerSchema, type LoadBalancer } from "./load-balancer.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { scaleSchema, type Scale } from "./scale.js";
import { serviceRegistrySchema, type ServiceRegistry } from "./service-registry.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateTaskSetRequest = {
  /** The short name or full Amazon Resource Name (ARN) of the service to create the task set in. */
  service: string;
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to
   * create the task set in.
   */
  cluster: string;
  /**
   * An optional non-unique tag that identifies this task set in external systems. If the task set
   * is associated with a service discovery registry, the tasks in this task set will have the
   * ECS_TASK_SET_EXTERNAL_ID Cloud Map attribute set to the provided value.
   */
  externalId?: string;
  /**
   * The task definition for the tasks in the task set to use. If a revision isn't specified, the
   * latest ACTIVE revision is used.
   */
  taskDefinition: string;
  networkConfiguration?: NetworkConfiguration;
  /**
   * A load balancer object representing the load balancer to use with the task set. The supported
   * load balancer types are either an Application Load Balancer or a Network Load Balancer.
   */
  loadBalancers?: LoadBalancer[];
  /**
   * The details of the service discovery registries to assign to this task set. For more
   * information, see Service discovery.
   */
  serviceRegistries?: ServiceRegistry[];
  /**
   * The launch type that new tasks in the task set uses. For more information, see Amazon ECS
   * launch types in the Amazon Elastic Container Service Developer Guide. If a launchType is
   * specified, the capacityProviderStrategy parameter must be omitted.
   */
  launchType?: LaunchTypeAmazonEc2ContainerServiceTaskSetApi;
  /**
   * The capacity provider strategy to use for the task set. A capacity provider strategy consists
   * of one or more capacity providers along with the base and weight to assign to them. A capacity
   * provider must be associated with the cluster to be used in a capacity provider strategy. The
   * PutClusterCapacityProviders API is used to associate a capacity provider with a cluster. Only
   * capacity providers with an ACTIVE or UPDATING status can be used. If a capacityProviderStrategy
   * is specified, the launchType parameter must be omitted. If no capacityProviderStrategy or
   * launchType is specified, the defaultCa
   */
  capacityProviderStrategy?: CapacityProviderStrategyItem[];
  /**
   * The platform version that the tasks in the task set uses. A platform version is specified only
   * for tasks using the Fargate launch type. If one isn't specified, the LATEST platform version is
   * used.
   */
  platformVersion?: string;
  scale?: Scale;
  /**
   * An identifier that you provide to ensure the idempotency of the request. It must be unique and
   * is case sensitive. Up to 36 ASCII characters in the range of 33-126 (inclusive) are allowed.
   */
  clientToken?: string;
  /**
   * The metadata that you apply to the task set to help you categorize and organize them. Each tag
   * consists of a key and an optional value. You define both. When a service is deleted, the tags
   * are deleted. The following basic restrictions apply to tags: Maximum number of tags per
   * resource - 50 For each resource, each tag key must be unique, and each tag key can have only
   * one value. Maximum key length - 128 Unicode characters in UTF-8 Maximum value length - 256
   * Unicode characters in UTF-8 If your tagging schema is used across multiple services and
   * resources, remember that other services may have re
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTaskSetRequestSchema: Schema<CreateTaskSetRequest> = s.object<CreateTaskSetRequest>(
  {
    service: s.string(),
    cluster: s.string(),
    externalId: s.optional(s.string()),
    taskDefinition: s.string(),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    loadBalancers: s.optional(s.array(s.lazy(() => loadBalancerSchema))),
    serviceRegistries: s.optional(s.array(s.lazy(() => serviceRegistrySchema))),
    launchType: s.optional(s.lazy(() => launchTypeAmazonEc2ContainerServiceTaskSetApiSchema)),
    capacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
    platformVersion: s.optional(s.string()),
    scale: s.optional(s.lazy(() => scaleSchema)),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
