import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./capacity-provider-strategy-item.js";
import {
  launchTypeRunTaskRequestSchema,
  type LaunchTypeRunTaskRequest,
} from "./launch-type-run-task-request.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { placementConstraintSchema, type PlacementConstraint } from "./placement-constraint.js";
import { placementStrategySchema, type PlacementStrategy } from "./placement-strategy.js";
import {
  propagateTagsRunTaskRequestSchema,
  type PropagateTagsRunTaskRequest,
} from "./propagate-tags-run-task-request.js";
import { tagSchema, type Tag } from "./tag.js";
import { taskOverrideSchema, type TaskOverride } from "./task-override.js";
import { taskVolumeConfigurationSchema, type TaskVolumeConfiguration } from "./task-volume-configuration.js";

export type RunTaskRequest = {
  /**
   * The capacity provider strategy to use for the task. If you want to use Amazon ECS Managed
   * Instances, you must use the capacityProviderStrategy request parameter and omit the launchType
   * request parameter. If a capacityProviderStrategy is specified, the launchType parameter must be
   * omitted. If no capacityProviderStrategy or launchType is specified, the
   * defaultCapacityProviderStrategy for the cluster is used. When you use cluster auto scaling, you
   * must specify capacityProviderStrategy and not launchType. A capacity provider strategy can
   * contain a maximum of 20 capacity providers.
   */
  capacityProviderStrategy?: CapacityProviderStrategyItem[];
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster to run your task on. If you do
   * not specify a cluster, the default cluster is assumed. Each account receives a default cluster
   * the first time you use the service, but you may also create other clusters.
   */
  cluster?: string;
  /**
   * The number of instantiations of the specified task to place on your cluster. You can specify up
   * to 10 tasks for each call.
   */
  count?: number;
  /**
   * Specifies whether to use Amazon ECS managed tags for the task. For more information, see
   * Tagging Your Amazon ECS Resources in the Amazon Elastic Container Service Developer Guide.
   */
  enableEcsManagedTags?: boolean;
  /**
   * Determines whether to use the execute command functionality for the containers in this task. If
   * true, this enables execute command functionality on all containers in the task. If true, then
   * the task definition must have a task role, or you must provide one as an override.
   */
  enableExecuteCommand?: boolean;
  /**
   * The name of the task group to associate with the task. The default value is the family name of
   * the task definition (for example, family:my-family-name).
   */
  group?: string;
  /**
   * The infrastructure to run your standalone task on. For more information, see Amazon ECS launch
   * types in the Amazon Elastic Container Service Developer Guide. If you want to use Amazon ECS
   * Managed Instances, you must use the capacityProviderStrategy request parameter and omit the
   * launchType request parameter. The FARGATE launch type runs your tasks on Fargate On-Demand
   * infrastructure. Fargate Spot infrastructure is available for use but a capacity provider
   * strategy must be used. For more information, see Fargate capacity providers in the Amazon ECS
   * Developer Guide. The EC2 launch type runs your
   */
  launchType?: LaunchTypeRunTaskRequest;
  networkConfiguration?: NetworkConfiguration;
  overrides?: TaskOverride;
  /**
   * An array of placement constraint objects to use for the task. You can specify up to 10
   * constraints for each task (including constraints in the task definition and those specified at
   * runtime).
   */
  placementConstraints?: PlacementConstraint[];
  /**
   * The placement strategy objects to use for the task. You can specify a maximum of 5 strategy
   * rules for each task.
   */
  placementStrategy?: PlacementStrategy[];
  /**
   * The platform version the task uses. A platform version is only specified for tasks hosted on
   * Fargate. If one isn't specified, the LATEST platform version is used. For more information, see
   * Fargate platform versions in the Amazon Elastic Container Service Developer Guide.
   */
  platformVersion?: string;
  /**
   * Specifies whether to propagate the tags from the task definition to the task. If no value is
   * specified, the tags aren't propagated. Tags can only be propagated to the task during task
   * creation. To add tags to a task after task creation, use theTagResource API action. An error
   * will be received if you specify the SERVICE option when running a task.
   */
  propagateTags?: PropagateTagsRunTaskRequest;
  /** This parameter is only used by Amazon ECS. It is not intended for use by customers. */
  referenceId?: string;
  /**
   * An optional tag specified when a task is started. For example, if you automatically trigger a
   * task to run a batch process job, you could apply a unique identifier for that job to your task
   * with the startedBy parameter. You can then identify which tasks belong to that job by filtering
   * the results of a ListTasks call with the startedBy value. Up to 128 letters (uppercase and
   * lowercase), numbers, hyphens (-), forward slash (/), and underscores (_) are allowed. If a task
   * is started by an Amazon ECS service, then the startedBy parameter contains the deployment ID of
   * the service that starts it.
   */
  startedBy?: string;
  /**
   * The metadata that you apply to the task to help you categorize and organize them. Each tag
   * consists of a key and an optional value, both of which you define. The following basic
   * restrictions apply to tags: Maximum number of tags per resource - 50 For each resource, each
   * tag key must be unique, and each tag key can have only one value. Maximum key length - 128
   * Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your
   * tagging schema is used across multiple services and resources, remember that other services may
   * have restrictions on allowed characters. Generally
   */
  tags?: Tag[];
  /**
   * The family and revision (family:revision) or full ARN of the task definition to run. If a
   * revision isn't specified, the latest ACTIVE revision is used. The full ARN value must match the
   * value that you specified as the Resource of the principal's permissions policy. When you
   * specify a task definition, you must either specify a specific revision, or all revisions in the
   * ARN. To specify a specific revision, include the revision number in the ARN. For example, to
   * specify revision 2, use arn:aws:ecs:us-east-1:111122223333:task-definition/TaskFamilyName:2. To
   * specify all revisions, use the wildcard
   */
  taskDefinition: string;
  /**
   * An identifier that you provide to ensure the idempotency of the request. It must be unique and
   * is case sensitive. Up to 64 characters are allowed. The valid characters are characters in the
   * range of 33-126, inclusive. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * The details of the volume that was configuredAtLaunch. You can configure the size, volumeType,
   * IOPS, throughput, snapshot and encryption in TaskManagedEBSVolumeConfiguration. The name of the
   * volume must match the name from the task definition.
   */
  volumeConfigurations?: TaskVolumeConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runTaskRequestSchema: Schema<RunTaskRequest> = s.object<RunTaskRequest>(
  {
    capacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
    cluster: s.optional(s.string()),
    count: s.optional(s.int()),
    enableEcsManagedTags: s.optional(s.boolean()),
    enableExecuteCommand: s.optional(s.boolean()),
    group: s.optional(s.string()),
    launchType: s.optional(s.lazy(() => launchTypeRunTaskRequestSchema)),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    overrides: s.optional(s.lazy(() => taskOverrideSchema)),
    placementConstraints: s.optional(s.array(s.lazy(() => placementConstraintSchema))),
    placementStrategy: s.optional(s.array(s.lazy(() => placementStrategySchema))),
    platformVersion: s.optional(s.string()),
    propagateTags: s.optional(s.lazy(() => propagateTagsRunTaskRequestSchema)),
    referenceId: s.optional(s.string()),
    startedBy: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    taskDefinition: s.string(),
    clientToken: s.optional(s.string()),
    volumeConfigurations: s.optional(s.array(s.lazy(() => taskVolumeConfigurationSchema))),
    _keysMap: {
      enableEcsManagedTags: "enableECSManagedTags",
    },
  },
  { additionalProperties: s.json() },
);
