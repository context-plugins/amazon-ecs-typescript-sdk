import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";
import {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./capacity-provider-strategy-item.js";
import { clusterConfigurationSchema, type ClusterConfiguration } from "./cluster-configuration.js";
import {
  clusterServiceConnectDefaultsSchema,
  type ClusterServiceConnectDefaults,
} from "./cluster-service-connect-defaults.js";
import { clusterSettingSchema, type ClusterSetting } from "./cluster-setting.js";
import { keyValuePairSchema, type KeyValuePair } from "./key-value-pair.js";
import { tagSchema, type Tag } from "./tag.js";

export type Cluster = {
  /**
   * The Amazon Resource Name (ARN) that identifies the cluster. For more information about the ARN
   * format, see Amazon Resource Name (ARN) in the Amazon ECS Developer Guide.
   */
  clusterArn?: string;
  /** A user-generated string that you use to identify your cluster. */
  clusterName?: string;
  configuration?: ClusterConfiguration;
  /**
   * The status of the cluster. The following are the possible states that are returned. ACTIVE The
   * cluster is ready to accept tasks and if applicable you can register container instances with
   * the cluster. PROVISIONING The cluster has capacity providers that are associated with it and
   * the resources needed for the capacity provider are being created. DEPROVISIONING The cluster
   * has capacity providers that are associated with it and the resources needed for the capacity
   * provider are being deleted. FAILED The cluster has capacity providers that are associated with
   * it and the resources needed for the ca
   */
  status?: string;
  /**
   * The number of container instances registered into the cluster. This includes container
   * instances in both ACTIVE and DRAINING status.
   */
  registeredContainerInstancesCount?: number;
  /** The number of tasks in the cluster that are in the RUNNING state. */
  runningTasksCount?: number;
  /** The number of tasks in the cluster that are in the PENDING state. */
  pendingTasksCount?: number;
  /**
   * The number of services that are running on the cluster in an ACTIVE state. You can view these
   * services with ListServices.
   */
  activeServicesCount?: number;
  /**
   * Additional information about your clusters that are separated by launch type. They include the
   * following: runningEC2TasksCount RunningFargateTasksCount pendingEC2TasksCount
   * pendingFargateTasksCount activeEC2ServiceCount activeFargateServiceCount
   * drainingEC2ServiceCount drainingFargateServiceCount
   */
  statistics?: KeyValuePair[];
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
   * The settings for the cluster. This parameter indicates whether CloudWatch Container Insights is
   * on or off for a cluster.
   */
  settings?: ClusterSetting[];
  /** The capacity providers associated with the cluster. */
  capacityProviders?: string[];
  /**
   * The default capacity provider strategy for the cluster. When services or tasks are run in the
   * cluster with no launch type or capacity provider strategy specified, the default capacity
   * provider strategy is used.
   */
  defaultCapacityProviderStrategy?: CapacityProviderStrategyItem[];
  /**
   * The resources attached to a cluster. When using a capacity provider with a cluster, the
   * capacity provider and associated resources are returned as cluster attachments.
   */
  attachments?: Attachment[];
  /**
   * The status of the capacity providers associated with the cluster. The following are the states
   * that are returned. UPDATE_IN_PROGRESS The available capacity providers for the cluster are
   * updating. UPDATE_COMPLETE The capacity providers have successfully updated. UPDATE_FAILED The
   * capacity provider updates failed.
   */
  attachmentsStatus?: string;
  serviceConnectDefaults?: ClusterServiceConnectDefaults;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSchema: Schema<Cluster> = s.object<Cluster>(
  {
    clusterArn: s.optional(s.string()),
    clusterName: s.optional(s.string()),
    configuration: s.optional(s.lazy(() => clusterConfigurationSchema)),
    status: s.optional(s.string()),
    registeredContainerInstancesCount: s.optional(s.int()),
    runningTasksCount: s.optional(s.int()),
    pendingTasksCount: s.optional(s.int()),
    activeServicesCount: s.optional(s.int()),
    statistics: s.optional(s.array(s.lazy(() => keyValuePairSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    settings: s.optional(s.array(s.lazy(() => clusterSettingSchema))),
    capacityProviders: s.optional(s.array(s.string())),
    defaultCapacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
    attachments: s.optional(s.array(s.lazy(() => attachmentSchema))),
    attachmentsStatus: s.optional(s.string()),
    serviceConnectDefaults: s.optional(s.lazy(() => clusterServiceConnectDefaultsSchema)),
  },
  { additionalProperties: s.json() },
);
