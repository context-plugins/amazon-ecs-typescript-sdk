import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { connectivitySchema, type Connectivity } from "./connectivity.js";
import { containerSchema, type Container } from "./container.js";
import { ephemeralStorageSchema, type EphemeralStorage } from "./ephemeral-storage.js";
import { healthStatusTaskSchema, type HealthStatusTask } from "./health-status-task.js";
import { inferenceAcceleratorSchema, type InferenceAccelerator } from "./inference-accelerator.js";
import {
  launchTypeAmazonEc2ContainerServiceTasksApiSchema,
  type LaunchTypeAmazonEc2ContainerServiceTasksApi,
} from "./launch-type-amazon-ec2-container-service-tasks-api.js";
import { stopCodeSchema, type StopCode } from "./stop-code.js";
import { tagSchema, type Tag } from "./tag.js";
import { taskEphemeralStorageSchema, type TaskEphemeralStorage } from "./task-ephemeral-storage.js";
import { taskOverrideSchema, type TaskOverride } from "./task-override.js";
import { trustedExecutionSummarySchema, type TrustedExecutionSummary } from "./trusted-execution-summary.js";

export type Task = {
  /**
   * The Elastic Network Adapter that's associated with the task if the task uses the awsvpc network
   * mode.
   */
  attachments?: Attachment[];
  /** The attributes of the task */
  attributes?: Attribute[];
  /** The Availability Zone for the task. */
  availabilityZone?: string;
  /** The capacity provider that's associated with the task. */
  capacityProviderName?: string;
  /** The ARN of the cluster that hosts the task. */
  clusterArn?: string;
  /** The connectivity status of a task. */
  connectivity?: Connectivity;
  /** The Unix timestamp for the time when the task last went into CONNECTED status. */
  connectivityAt?: Date;
  /** The ARN of the container instances that host the task. */
  containerInstanceArn?: string;
  /** The containers that's associated with the task. */
  containers?: Container[];
  /**
   * The number of CPU units used by the task as expressed in a task definition. It can be expressed
   * as an integer using CPU units (for example, 1024). It can also be expressed as a string using
   * vCPUs (for example, 1 vCPU or 1 vcpu). String values are converted to an integer that indicates
   * the CPU units when the task definition is registered. If you're using the EC2 launch type or
   * the external launch type, this field is optional. Supported values are between 128 CPU units
   * (0.125 vCPUs) and 196608 CPU units (192 vCPUs). If you do not specify a value, the parameter is
   * ignored. This field is required
   */
  cpu?: string;
  /**
   * The Unix timestamp for the time when the task was created. More specifically, it's for the time
   * when the task entered the PENDING state.
   */
  createdAt?: Date;
  /** The desired status of the task. For more information, see Task Lifecycle. */
  desiredStatus?: string;
  /**
   * Determines whether execute command functionality is turned on for this task. If true, execute
   * command functionality is turned on all the containers in the task.
   */
  enableExecuteCommand?: boolean;
  /** The Unix timestamp for the time when the task execution stopped. */
  executionStoppedAt?: Date;
  /** The name of the task group that's associated with the task. */
  group?: string;
  /**
   * The health status for the task. It's determined by the health of the essential containers in
   * the task. If all essential containers in the task are reporting as HEALTHY, the task status
   * also reports as HEALTHY. If any essential containers in the task are reporting as UNHEALTHY or
   * UNKNOWN, the task status also reports as UNHEALTHY or UNKNOWN. The Amazon ECS container agent
   * doesn't monitor or report on Docker health checks that are embedded in a container image and
   * not specified in the container definition. For example, this includes those specified in a
   * parent image or from the image's Dockerfil
   */
  healthStatus?: HealthStatusTask;
  /** The Elastic Inference accelerator that's associated with the task. */
  inferenceAccelerators?: InferenceAccelerator[];
  /** The last known status for the task. For more information, see Task Lifecycle. */
  lastStatus?: string;
  /**
   * The infrastructure where your task runs on. For more information, see Amazon ECS launch types
   * in the Amazon Elastic Container Service Developer Guide.
   */
  launchType?: LaunchTypeAmazonEc2ContainerServiceTasksApi;
  /**
   * The amount of memory (in MiB) that the task uses as expressed in a task definition. It can be
   * expressed as an integer using MiB (for example, 1024). If it's expressed as a string using GB
   * (for example, 1GB or 1 GB), it's converted to an integer indicating the MiB when the task
   * definition is registered. If you use the EC2 launch type, this field is optional. If you use
   * the Fargate launch type, this field is required. You must use one of the following values. The
   * value that you choose determines the range of supported values for the cpu parameter. 512 (0.5
   * GB), 1024 (1 GB), 2048 (2 GB) - Availab
   */
  memory?: string;
  overrides?: TaskOverride;
  /**
   * The platform version where your task runs on. A platform version is only specified for tasks
   * that use the Fargate launch type. If you didn't specify one, the LATEST platform version is
   * used. For more information, see Fargate Platform Versions in the Amazon Elastic Container
   * Service Developer Guide.
   */
  platformVersion?: string;
  /**
   * The operating system that your tasks are running on. A platform family is specified only for
   * tasks that use the Fargate launch type. All tasks that run as part of this service must use the
   * same platformFamily value as the service (for example, LINUX.).
   */
  platformFamily?: string;
  /** The Unix timestamp for the time when the container image pull began. */
  pullStartedAt?: Date;
  /** The Unix timestamp for the time when the container image pull completed. */
  pullStoppedAt?: Date;
  /**
   * The Unix timestamp for the time when the task started. More specifically, it's for the time
   * when the task transitioned from the PENDING state to the RUNNING state.
   */
  startedAt?: Date;
  /**
   * The tag specified when a task is started. If an Amazon ECS service started the task, the
   * startedBy parameter contains the deployment ID of that service.
   */
  startedBy?: string;
  /**
   * The stop code indicating why a task was stopped. The stoppedReason might contain additional
   * details. For more information about stop code, see Stopped tasks error codes in the Amazon ECS
   * Developer Guide.
   */
  stopCode?: StopCode;
  /**
   * The Unix timestamp for the time when the task was stopped. More specifically, it's for the time
   * when the task transitioned from the RUNNING state to the STOPPED state.
   */
  stoppedAt?: Date;
  /** The reason that the task was stopped. */
  stoppedReason?: string;
  /**
   * The Unix timestamp for the time when the task stops. More specifically, it's for the time when
   * the task transitions from the RUNNING state to STOPPING.
   */
  stoppingAt?: Date;
  /**
   * The metadata that you apply to the task to help you categorize and organize the task. Each tag
   * consists of a key and an optional value. You define both the key and value. The following basic
   * restrictions apply to tags: Maximum number of tags per resource - 50 For each resource, each
   * tag key must be unique, and each tag key can have only one value. Maximum key length - 128
   * Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your
   * tagging schema is used across multiple services and resources, remember that other services may
   * have restrictions on allowed character
   */
  tags?: Tag[];
  /** The Amazon Resource Name (ARN) of the task. */
  taskArn?: string;
  /** The ARN of the task definition that creates the task. */
  taskDefinitionArn?: string;
  /**
   * The version counter for the task. Every time a task experiences a change that starts a
   * CloudWatch event, the version counter is incremented. If you replicate your Amazon ECS task
   * state with CloudWatch Events, you can compare the version of a task reported by the Amazon ECS
   * API actions with the version reported in CloudWatch Events for the task (inside the detail
   * object) to verify that the version in your event stream is current.
   */
  version?: number;
  ephemeralStorage?: EphemeralStorage;
  fargateEphemeralStorage?: TaskEphemeralStorage;
  trustedExecutionSummary?: TrustedExecutionSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskSchema: Schema<Task> = s.object<Task>(
  {
    attachments: s.optional(s.array(s.lazy(() => attachmentSchema))),
    attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
    availabilityZone: s.optional(s.string()),
    capacityProviderName: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    connectivity: s.optional(s.lazy(() => connectivitySchema)),
    connectivityAt: s.optional(s.dateTime()),
    containerInstanceArn: s.optional(s.string()),
    containers: s.optional(s.array(s.lazy(() => containerSchema))),
    cpu: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    desiredStatus: s.optional(s.string()),
    enableExecuteCommand: s.optional(s.boolean()),
    executionStoppedAt: s.optional(s.dateTime()),
    group: s.optional(s.string()),
    healthStatus: s.optional(s.lazy(() => healthStatusTaskSchema)),
    inferenceAccelerators: s.optional(s.array(s.lazy(() => inferenceAcceleratorSchema))),
    lastStatus: s.optional(s.string()),
    launchType: s.optional(s.lazy(() => launchTypeAmazonEc2ContainerServiceTasksApiSchema)),
    memory: s.optional(s.string()),
    overrides: s.optional(s.lazy(() => taskOverrideSchema)),
    platformVersion: s.optional(s.string()),
    platformFamily: s.optional(s.string()),
    pullStartedAt: s.optional(s.dateTime()),
    pullStoppedAt: s.optional(s.dateTime()),
    startedAt: s.optional(s.dateTime()),
    startedBy: s.optional(s.string()),
    stopCode: s.optional(s.lazy(() => stopCodeSchema)),
    stoppedAt: s.optional(s.dateTime()),
    stoppedReason: s.optional(s.string()),
    stoppingAt: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    taskArn: s.optional(s.string()),
    taskDefinitionArn: s.optional(s.string()),
    version: s.optional(s.int()),
    ephemeralStorage: s.optional(s.lazy(() => ephemeralStorageSchema)),
    fargateEphemeralStorage: s.optional(s.lazy(() => taskEphemeralStorageSchema)),
    trustedExecutionSummary: s.optional(s.lazy(() => trustedExecutionSummarySchema)),
  },
  { additionalProperties: s.json() },
);
