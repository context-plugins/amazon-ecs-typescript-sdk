import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import {
  propagateTagsStartTaskRequestSchema,
  type PropagateTagsStartTaskRequest,
} from "./propagate-tags-start-task-request.js";
import { tagSchema, type Tag } from "./tag.js";
import { taskOverrideSchema, type TaskOverride } from "./task-override.js";
import { taskVolumeConfigurationSchema, type TaskVolumeConfiguration } from "./task-volume-configuration.js";

export type StartTaskRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster where to start your task. If
   * you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /**
   * The container instance IDs or full ARN entries for the container instances where you would like
   * to place your task. You can specify up to 10 container instances.
   */
  containerInstances: string[];
  /**
   * Specifies whether to use Amazon ECS managed tags for the task. For more information, see
   * Tagging Your Amazon ECS Resources in the Amazon Elastic Container Service Developer Guide.
   */
  enableEcsManagedTags?: boolean;
  /**
   * Whether or not the execute command functionality is turned on for the task. If true, this turns
   * on the execute command functionality on all containers in the task.
   */
  enableExecuteCommand?: boolean;
  /**
   * The name of the task group to associate with the task. The default value is the family name of
   * the task definition (for example, family:my-family-name).
   */
  group?: string;
  networkConfiguration?: NetworkConfiguration;
  overrides?: TaskOverride;
  /**
   * Specifies whether to propagate the tags from the task definition or the service to the task. If
   * no value is specified, the tags aren't propagated.
   */
  propagateTags?: PropagateTagsStartTaskRequest;
  /** This parameter is only used by Amazon ECS. It is not intended for use by customers. */
  referenceId?: string;
  /**
   * An optional tag specified when a task is started. For example, if you automatically trigger a
   * task to run a batch process job, you could apply a unique identifier for that job to your task
   * with the startedBy parameter. You can then identify which tasks belong to that job by filtering
   * the results of a ListTasks call with the startedBy value. Up to 36 letters (uppercase and
   * lowercase), numbers, hyphens (-), forward slash (/), and underscores (_) are allowed. If a task
   * is started by an Amazon ECS service, the startedBy parameter contains the deployment ID of the
   * service that starts it.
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
   * The family and revision (family:revision) or full ARN of the task definition to start. If a
   * revision isn't specified, the latest ACTIVE revision is used.
   */
  taskDefinition: string;
  /**
   * The details of the volume that was configuredAtLaunch. You can configure the size, volumeType,
   * IOPS, throughput, snapshot and encryption in TaskManagedEBSVolumeConfiguration. The name of the
   * volume must match the name from the task definition.
   */
  volumeConfigurations?: TaskVolumeConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startTaskRequestSchema: Schema<StartTaskRequest> = s.object<StartTaskRequest>(
  {
    cluster: s.optional(s.string()),
    containerInstances: s.array(s.string()),
    enableEcsManagedTags: s.optional(s.boolean()),
    enableExecuteCommand: s.optional(s.boolean()),
    group: s.optional(s.string()),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    overrides: s.optional(s.lazy(() => taskOverrideSchema)),
    propagateTags: s.optional(s.lazy(() => propagateTagsStartTaskRequestSchema)),
    referenceId: s.optional(s.string()),
    startedBy: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    taskDefinition: s.string(),
    volumeConfigurations: s.optional(s.array(s.lazy(() => taskVolumeConfigurationSchema))),
    _keysMap: {
      enableEcsManagedTags: "enableECSManagedTags",
    },
  },
  { additionalProperties: s.json() },
);
