import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentUpdateStatusSchema, type AgentUpdateStatus } from "./agent-update-status.js";
import { attachmentSchema, type Attachment } from "./attachment.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import {
  containerInstanceHealthStatusSchema,
  type ContainerInstanceHealthStatus,
} from "./container-instance-health-status.js";
import { gpuDeviceSchema, type GpuDevice } from "./gpu-device.js";
import { resourceSchema, type Resource } from "./resource.js";
import { tagSchema, type Tag } from "./tag.js";
import { versionInfoSchema, type VersionInfo } from "./version-info.js";

export type ContainerInstance = {
  /**
   * The Amazon Resource Name (ARN) of the container instance. For more information about the ARN
   * format, see Amazon Resource Name (ARN) in the Amazon ECS Developer Guide.
   */
  containerInstanceArn?: string;
  /**
   * The ID of the container instance. For Amazon EC2 instances, this value is the Amazon EC2
   * instance ID. For external instances, this value is the Amazon Web Services Systems Manager
   * managed instance ID.
   */
  ec2InstanceId?: string;
  /** The capacity provider that's associated with the container instance. */
  capacityProviderName?: string;
  /**
   * The version counter for the container instance. Every time a container instance experiences a
   * change that triggers a CloudWatch event, the version counter is incremented. If you're
   * replicating your Amazon ECS container instance state with CloudWatch Events, you can compare
   * the version of a container instance reported by the Amazon ECS APIs with the version reported
   * in CloudWatch Events for the container instance (inside the detail object) to verify that the
   * version in your event stream is current.
   */
  version?: number;
  versionInfo?: VersionInfo;
  /**
   * For CPU and memory resource types, this parameter describes the remaining CPU and memory that
   * wasn't already allocated to tasks and is therefore available for new tasks. For port resource
   * types, this parameter describes the ports that were reserved by the Amazon ECS container agent
   * (at instance registration time) and any task containers that have reserved port mappings on the
   * host (with the host or bridge network mode). Any port that's not specified here is available
   * for new tasks.
   */
  remainingResources?: Resource[];
  /**
   * For CPU and memory resource types, this parameter describes the amount of each resource that
   * was available on the container instance when the container agent registered it with Amazon ECS.
   * This value represents the total amount of CPU and memory that can be allocated on this
   * container instance to tasks. For port resource types, this parameter describes the ports that
   * were reserved by the Amazon ECS container agent when it registered the container instance with
   * Amazon ECS.
   */
  registeredResources?: Resource[];
  /**
   * The status of the container instance. The valid values are REGISTERING, REGISTRATION_FAILED,
   * ACTIVE, INACTIVE, DEREGISTERING, or DRAINING. If your account has opted in to the
   * awsvpcTrunking account setting, then any newly registered container instance will transition to
   * a REGISTERING status while the trunk elastic network interface is provisioned for the instance.
   * If the registration fails, the instance will transition to a REGISTRATION_FAILED status. You
   * can describe the container instance and see the reason for failure in the statusReason
   * parameter. Once the container instance is terminated,
   */
  status?: string;
  /** The reason that the container instance reached its current status. */
  statusReason?: string;
  /**
   * This parameter returns true if the agent is connected to Amazon ECS. An instance with an agent
   * that may be unhealthy or stopped return false. Only instances connected to an agent can accept
   * task placement requests.
   */
  agentConnected?: boolean;
  /**
   * The number of tasks on the container instance that have a desired status (desiredStatus) of
   * RUNNING.
   */
  runningTasksCount?: number;
  /** The number of tasks on the container instance that are in the PENDING status. */
  pendingTasksCount?: number;
  /**
   * The status of the most recent agent update. If an update wasn't ever requested, this value is
   * NULL.
   */
  agentUpdateStatus?: AgentUpdateStatus;
  /**
   * The attributes set for the container instance, either by the Amazon ECS container agent at
   * instance registration or manually with the PutAttributes operation.
   */
  attributes?: Attribute[];
  /** The Unix timestamp for the time when the container instance was registered. */
  registeredAt?: Date;
  /** The resources attached to a container instance, such as an elastic network interface. */
  attachments?: Attachment[];
  /**
   * The metadata that you apply to the container instance to help you categorize and organize them.
   * Each tag consists of a key and an optional value. You define both. The following basic
   * restrictions apply to tags: Maximum number of tags per resource - 50 For each resource, each
   * tag key must be unique, and each tag key can have only one value. Maximum key length - 128
   * Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your
   * tagging schema is used across multiple services and resources, remember that other services may
   * have restrictions on allowed characters. Gener
   */
  tags?: Tag[];
  healthStatus?: ContainerInstanceHealthStatus;
  /**
   * The state of each GPU on the container instance, including its sharing mode and available
   * memory. This field is present only for container instances that support GPU sharing.
   */
  gpuDevices?: GpuDevice[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerInstanceSchema: Schema<ContainerInstance> = s.object<ContainerInstance>(
  {
    containerInstanceArn: s.optional(s.string()),
    ec2InstanceId: s.optional(s.string()),
    capacityProviderName: s.optional(s.string()),
    version: s.optional(s.int()),
    versionInfo: s.optional(s.lazy(() => versionInfoSchema)),
    remainingResources: s.optional(s.array(s.lazy(() => resourceSchema))),
    registeredResources: s.optional(s.array(s.lazy(() => resourceSchema))),
    status: s.optional(s.string()),
    statusReason: s.optional(s.string()),
    agentConnected: s.optional(s.boolean()),
    runningTasksCount: s.optional(s.int()),
    pendingTasksCount: s.optional(s.int()),
    agentUpdateStatus: s.optional(s.lazy(() => agentUpdateStatusSchema)),
    attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
    registeredAt: s.optional(s.dateTime()),
    attachments: s.optional(s.array(s.lazy(() => attachmentSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    healthStatus: s.optional(s.lazy(() => containerInstanceHealthStatusSchema)),
    gpuDevices: s.optional(s.array(s.lazy(() => gpuDeviceSchema))),
  },
  { additionalProperties: s.json() },
);
