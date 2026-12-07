import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { compatibilitySchema, type Compatibility } from "./compatibility.js";
import { containerDefinitionSchema, type ContainerDefinition } from "./container-definition.js";
import { ephemeralStorageSchema, type EphemeralStorage } from "./ephemeral-storage.js";
import { inferenceAcceleratorSchema, type InferenceAccelerator } from "./inference-accelerator.js";
import {
  ipcModeAmazonEc2ContainerServiceTaskDefinitionsApiSchema,
  type IpcModeAmazonEc2ContainerServiceTaskDefinitionsApi,
} from "./ipc-mode-amazon-ec2-container-service-task-definitions-api.js";
import { networkModeSchema, type NetworkMode } from "./network-mode.js";
import {
  pidModeAmazonEc2ContainerServiceTaskDefinitionsApiSchema,
  type PidModeAmazonEc2ContainerServiceTaskDefinitionsApi,
} from "./pid-mode-amazon-ec2-container-service-task-definitions-api.js";
import { proxyConfigurationSchema, type ProxyConfiguration } from "./proxy-configuration.js";
import { requiresCompatibilitySchema, type RequiresCompatibility } from "./requires-compatibility.js";
import { runtimePlatformSchema, type RuntimePlatform } from "./runtime-platform.js";
import {
  statusAmazonEc2ContainerServiceTaskDefinitionsApiSchema,
  type StatusAmazonEc2ContainerServiceTaskDefinitionsApi,
} from "./status-amazon-ec2-container-service-task-definitions-api.js";
import {
  taskDefinitionPlacementConstraintSchema,
  type TaskDefinitionPlacementConstraint,
} from "./task-definition-placement-constraint.js";
import {
  trustedExecutionConfigurationSchema,
  type TrustedExecutionConfiguration,
} from "./trusted-execution-configuration.js";
import { volumeSchema, type Volume } from "./volume.js";

export type TaskDefinition = {
  /** The full Amazon Resource Name (ARN) of the task definition. */
  taskDefinitionArn?: string;
  /**
   * A list of container definitions in JSON format that describe the different containers that make
   * up your task. For more information about container definition parameters and defaults, see
   * Amazon ECS Task Definitions in the Amazon Elastic Container Service Developer Guide.
   */
  containerDefinitions?: ContainerDefinition[];
  /**
   * The name of a family that this task definition is registered to. Up to 255 characters are
   * allowed. Letters (both uppercase and lowercase letters), numbers, hyphens (-), and underscores
   * (_) are allowed. A family groups multiple versions of a task definition. Amazon ECS gives the
   * first task definition that you registered to a family a revision number of 1. Amazon ECS gives
   * sequential revision numbers to each task definition that you add.
   */
  family?: string;
  /**
   * The short name or full Amazon Resource Name (ARN) of the Identity and Access Management role
   * that grants containers in the task permission to call Amazon Web Services APIs on your behalf.
   * For informationabout the required IAM roles for Amazon ECS, see IAM roles for Amazon ECS in the
   * Amazon Elastic Container Service Developer Guide.
   */
  taskRoleArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the task execution role that grants the Amazon ECS container
   * agent permission to make Amazon Web Services API calls on your behalf. For informationabout the
   * required IAM roles for Amazon ECS, see IAM roles for Amazon ECS in the Amazon Elastic Container
   * Service Developer Guide.
   */
  executionRoleArn?: string;
  /**
   * The Docker networking mode to use for the containers in the task. The valid values are none,
   * bridge, awsvpc, and host. If no network mode is specified, the default is bridge. For Amazon
   * ECS tasks on Fargate, the awsvpc network mode is required. For Amazon ECS tasks on Amazon EC2
   * Linux instances, any network mode can be used. For Amazon ECS tasks on Amazon EC2 Windows
   * instances, &lt;default&gt; or awsvpc can be used. If the network mode is set to none, you
   * cannot specify port mappings in your container definitions, and the tasks containers do not
   * have external connectivity. The host and awsvpc
   */
  networkMode?: NetworkMode;
  /**
   * The revision of the task in a particular family. The revision is a version number of a task
   * definition in a family. When you register a task definition for the first time, the revision is
   * 1. Each time that you register a new revision of a task definition in the same family, the
   * revision value always increases by one. This is even if you deregistered previous revisions in
   * this family.
   */
  revision?: number;
  /**
   * The list of data volume definitions for the task. For more information, see Using data volumes
   * in tasks in the Amazon Elastic Container Service Developer Guide. The host and sourcePath
   * parameters aren't supported for tasks run on Fargate.
   */
  volumes?: Volume[];
  /** The status of the task definition. */
  status?: StatusAmazonEc2ContainerServiceTaskDefinitionsApi;
  /**
   * The container instance attributes required by your task. When an Amazon EC2 instance is
   * registered to your cluster, the Amazon ECS container agent assigns some standard attributes to
   * the instance. You can apply custom attributes. These are specified as key-value pairs using the
   * Amazon ECS console or the PutAttributes API. These attributes are used when determining task
   * placement for tasks hosted on Amazon EC2 instances. For more information, see Attributes in the
   * Amazon Elastic Container Service Developer Guide. This parameter isn't supported for tasks run
   * on Fargate.
   */
  requiresAttributes?: Attribute[];
  /**
   * An array of placement constraint objects to use for tasks. This parameter isn't supported for
   * tasks run on Fargate.
   */
  placementConstraints?: TaskDefinitionPlacementConstraint[];
  /**
   * Amazon ECS validates the task definition parameters with those supported by the launch type.
   * For more information, see Amazon ECS launch types in the Amazon Elastic Container Service
   * Developer Guide.
   */
  compatibilities?: Compatibility[];
  runtimePlatform?: RuntimePlatform;
  /**
   * The task launch types the task definition was validated against. The valid values are
   * MANAGED_INSTANCES, EC2, FARGATE, and EXTERNAL. For more information, see Amazon ECS launch
   * types in the Amazon Elastic Container Service Developer Guide.
   */
  requiresCompatibilities?: RequiresCompatibility[];
  /**
   * The number of cpu units used by the task. If you use the EC2 launch type, this field is
   * optional. Any value can be used. If you use the Fargate launch type, this field is required.
   * You must use one of the following values. The value that you choose determines your range of
   * valid values for the memory parameter. If you're using the EC2 launch type or the external
   * launch type, this field is optional. Supported values are between 128 CPU units (0.125 vCPUs)
   * and 196608 CPU units (192 vCPUs). This field is required for Fargate. For information about the
   * valid values, see Task size in the Amazon Ela
   */
  cpu?: string;
  /**
   * The amount (in MiB) of memory used by the task. If your tasks runs on Amazon EC2 instances, you
   * must specify either a task-level memory value or a container-level memory value. This field is
   * optional and any value can be used. If a task-level memory value is specified, the
   * container-level memory value is optional. For more information regarding container-level memory
   * and memory reservation, see ContainerDefinition. If your tasks runs on Fargate, this field is
   * required. You must use one of the following values. The value you choose determines your range
   * of valid values for the cpu parameter. 51
   */
  memory?: string;
  /** The Elastic Inference accelerator that's associated with the task. */
  inferenceAccelerators?: InferenceAccelerator[];
  /**
   * The process namespace to use for the containers in the task. The valid values are host or task.
   * On Fargate for Linux containers, the only valid value is task. For example, monitoring sidecars
   * might need pidMode to access information about other containers running in the same task. If
   * host is specified, all containers within the tasks that specified the host PID mode on the same
   * container instance share the same process namespace with the host Amazon EC2 instance. If task
   * is specified, all containers within the specified task share the same process namespace. If no
   * value is specified, the The d
   */
  pidMode?: PidModeAmazonEc2ContainerServiceTaskDefinitionsApi;
  /**
   * The IPC resource namespace to use for the containers in the task. The valid values are host,
   * task, or none. If host is specified, then all containers within the tasks that specified the
   * host IPC mode on the same container instance share the same IPC resources with the host Amazon
   * EC2 instance. If task is specified, all containers within the specified task share the same IPC
   * resources. If none is specified, then IPC resources within the containers of a task are private
   * and not shared with other containers in a task or on the container instance. If no value is
   * specified, then the IPC resource na
   */
  ipcMode?: IpcModeAmazonEc2ContainerServiceTaskDefinitionsApi;
  proxyConfiguration?: ProxyConfiguration;
  /** The Unix timestamp for the time when the task definition was registered. */
  registeredAt?: Date;
  /** The Unix timestamp for the time when the task definition was deregistered. */
  deregisteredAt?: Date;
  /** The Unix timestamp for the time when the task definition delete was requested. */
  deleteRequestedAt?: Date;
  /** The principal that registered the task definition. */
  registeredBy?: string;
  ephemeralStorage?: EphemeralStorage;
  /**
   * Enables fault injection and allows for fault injection requests to be accepted from the task's
   * containers. The default value is false.
   */
  enableFaultInjection?: boolean;
  trustedExecutionConfiguration?: TrustedExecutionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskDefinitionSchema: Schema<TaskDefinition> = s.object<TaskDefinition>(
  {
    taskDefinitionArn: s.optional(s.string()),
    containerDefinitions: s.optional(s.array(s.lazy(() => containerDefinitionSchema))),
    family: s.optional(s.string()),
    taskRoleArn: s.optional(s.string()),
    executionRoleArn: s.optional(s.string()),
    networkMode: s.optional(s.lazy(() => networkModeSchema)),
    revision: s.optional(s.int()),
    volumes: s.optional(s.array(s.lazy(() => volumeSchema))),
    status: s.optional(s.lazy(() => statusAmazonEc2ContainerServiceTaskDefinitionsApiSchema)),
    requiresAttributes: s.optional(s.array(s.lazy(() => attributeSchema))),
    placementConstraints: s.optional(s.array(s.lazy(() => taskDefinitionPlacementConstraintSchema))),
    compatibilities: s.optional(s.array(s.lazy(() => compatibilitySchema))),
    runtimePlatform: s.optional(s.lazy(() => runtimePlatformSchema)),
    requiresCompatibilities: s.optional(s.array(s.lazy(() => requiresCompatibilitySchema))),
    cpu: s.optional(s.string()),
    memory: s.optional(s.string()),
    inferenceAccelerators: s.optional(s.array(s.lazy(() => inferenceAcceleratorSchema))),
    pidMode: s.optional(s.lazy(() => pidModeAmazonEc2ContainerServiceTaskDefinitionsApiSchema)),
    ipcMode: s.optional(s.lazy(() => ipcModeAmazonEc2ContainerServiceTaskDefinitionsApiSchema)),
    proxyConfiguration: s.optional(s.lazy(() => proxyConfigurationSchema)),
    registeredAt: s.optional(s.dateTime()),
    deregisteredAt: s.optional(s.dateTime()),
    deleteRequestedAt: s.optional(s.dateTime()),
    registeredBy: s.optional(s.string()),
    ephemeralStorage: s.optional(s.lazy(() => ephemeralStorageSchema)),
    enableFaultInjection: s.optional(s.boolean()),
    trustedExecutionConfiguration: s.optional(s.lazy(() => trustedExecutionConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
