import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./capacity-provider-strategy-item.js";
import { clusterConfigurationSchema, type ClusterConfiguration } from "./cluster-configuration.js";
import {
  clusterServiceConnectDefaultsRequestSchema,
  type ClusterServiceConnectDefaultsRequest,
} from "./cluster-service-connect-defaults-request.js";
import { clusterSettingSchema, type ClusterSetting } from "./cluster-setting.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateClusterRequest = {
  /**
   * The name of your cluster. If you don't specify a name for your cluster, you create a cluster
   * that's named default. Up to 255 letters (uppercase and lowercase), numbers, underscores, and
   * hyphens are allowed.
   */
  clusterName?: string;
  /**
   * The metadata that you apply to the cluster to help you categorize and organize them. Each tag
   * consists of a key and an optional value. You define both. The following basic restrictions
   * apply to tags: Maximum number of tags per resource - 50 For each resource, each tag key must be
   * unique, and each tag key can have only one value. Maximum key length - 128 Unicode characters
   * in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your tagging schema is used
   * across multiple services and resources, remember that other services may have restrictions on
   * allowed characters. Generally allowe
   */
  tags?: Tag[];
  /**
   * The setting to use when creating a cluster. This parameter is used to turn on CloudWatch
   * Container Insights for a cluster. If this value is specified, it overrides the
   * containerInsights value set with PutAccountSetting or PutAccountSettingDefault.
   */
  settings?: ClusterSetting[];
  configuration?: ClusterConfiguration;
  /**
   * The short name of one or more capacity providers to associate with the cluster. A capacity
   * provider must be associated with a cluster before it can be included as part of the default
   * capacity provider strategy of the cluster or used in a capacity provider strategy when calling
   * the CreateService or RunTask actions. If specifying a capacity provider that uses an Auto
   * Scaling group, the capacity provider must be created but not associated with another cluster.
   * New Auto Scaling group capacity providers can be created with the CreateCapacityProvider API
   * operation. To use a Fargate capacity provider
   */
  capacityProviders?: string[];
  /**
   * The capacity provider strategy to set as the default for the cluster. After a default capacity
   * provider strategy is set for a cluster, when you call the CreateService or RunTask APIs with no
   * capacity provider strategy or launch type specified, the default capacity provider strategy for
   * the cluster is used. If a default capacity provider strategy isn't defined for a cluster when
   * it was created, it can be defined later with the PutClusterCapacityProviders API operation.
   */
  defaultCapacityProviderStrategy?: CapacityProviderStrategyItem[];
  serviceConnectDefaults?: ClusterServiceConnectDefaultsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createClusterRequestSchema: Schema<CreateClusterRequest> = s.object<CreateClusterRequest>(
  {
    clusterName: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    settings: s.optional(s.array(s.lazy(() => clusterSettingSchema))),
    configuration: s.optional(s.lazy(() => clusterConfigurationSchema)),
    capacityProviders: s.optional(s.array(s.string())),
    defaultCapacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
    serviceConnectDefaults: s.optional(s.lazy(() => clusterServiceConnectDefaultsRequestSchema)),
  },
  { additionalProperties: s.json() },
);
