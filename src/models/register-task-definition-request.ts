import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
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
import { tagSchema, type Tag } from "./tag.js";
import {
  taskDefinitionPlacementConstraintSchema,
  type TaskDefinitionPlacementConstraint,
} from "./task-definition-placement-constraint.js";
import {
  trustedExecutionConfigurationSchema,
  type TrustedExecutionConfiguration,
} from "./trusted-execution-configuration.js";
import { volumeSchema, type Volume } from "./volume.js";

export type RegisterTaskDefinitionRequest = {
  /**
   * You must specify a family for a task definition. You can use it track multiple versions of the
   * same task definition. The family is used as a name for your task definition. Up to 255 letters
   * (uppercase and lowercase), numbers, underscores, and hyphens are allowed.
   */
  family: string;
  /**
   * The short name or full Amazon Resource Name (ARN) of the IAM role that containers in this task
   * can assume. All containers in this task are granted the permissions that are specified in this
   * role. For more information, see IAM Roles for Tasks in the Amazon Elastic Container Service
   * Developer Guide.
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
   * A list of container definitions in JSON format that describe the different containers that make
   * up your task.
   */
  containerDefinitions: ContainerDefinition[];
  /** A list of volume definitions in JSON format that containers in your task might use. */
  volumes?: Volume[];
  /**
   * An array of placement constraint objects to use for the task. You can specify a maximum of 10
   * constraints for each task. This limit includes constraints in the task definition and those
   * specified at runtime.
   */
  placementConstraints?: TaskDefinitionPlacementConstraint[];
  /**
   * The task launch type that Amazon ECS validates the task definition against. A client exception
   * is returned if the task definition doesn't validate against the compatibilities specified. If
   * no value is specified, the parameter is omitted from the response.
   */
  requiresCompatibilities?: RequiresCompatibility[];
  /**
   * The number of CPU units used by the task. It can be expressed as an integer using CPU units
   * (for example, 1024) or as a string using vCPUs (for example, 1 vCPU or 1 vcpu) in a task
   * definition. String values are converted to an integer indicating the CPU units when the task
   * definition is registered. Task-level CPU and memory parameters are ignored for Windows
   * containers. We recommend specifying container-level resources for Windows containers. If you're
   * using the EC2 launch type or external launch type, this field is optional. Supported values are
   * between 128 CPU units (0.125 vCPUs) and 196608
   */
  cpu?: string;
  /**
   * The amount of memory (in MiB) used by the task. It can be expressed as an integer using MiB
   * (for example ,1024) or as a string using GB (for example, 1GB or 1 GB) in a task definition.
   * String values are converted to an integer indicating the MiB when the task definition is
   * registered. Task-level CPU and memory parameters are ignored for Windows containers. We
   * recommend specifying container-level resources for Windows containers. If using the EC2 launch
   * type, this field is optional. If using the Fargate launch type, this field is required and you
   * must use one of the following values. This deter
   */
  memory?: string;
  /**
   * The metadata that you apply to the task definition to help you categorize and organize them.
   * Each tag consists of a key and an optional value. You define both of them. The following basic
   * restrictions apply to tags: Maximum number of tags per resource - 50 For each resource, each
   * tag key must be unique, and each tag key can have only one value. Maximum key length - 128
   * Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your
   * tagging schema is used across multiple services and resources, remember that other services may
   * have restrictions on allowed characters.
   */
  tags?: Tag[];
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
  /** The Elastic Inference accelerators to use for the containers in the task. */
  inferenceAccelerators?: InferenceAccelerator[];
  ephemeralStorage?: EphemeralStorage;
  runtimePlatform?: RuntimePlatform;
  /**
   * Enables fault injection when you register your task definition and allows for fault injection
   * requests to be accepted from the task's containers. The default value is false.
   */
  enableFaultInjection?: boolean;
  trustedExecutionConfiguration?: TrustedExecutionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerTaskDefinitionRequestSchema: Schema<RegisterTaskDefinitionRequest> =
  s.object<RegisterTaskDefinitionRequest>(
    {
      family: s.string(),
      taskRoleArn: s.optional(s.string()),
      executionRoleArn: s.optional(s.string()),
      networkMode: s.optional(s.lazy(() => networkModeSchema)),
      containerDefinitions: s.array(s.lazy(() => containerDefinitionSchema)),
      volumes: s.optional(s.array(s.lazy(() => volumeSchema))),
      placementConstraints: s.optional(s.array(s.lazy(() => taskDefinitionPlacementConstraintSchema))),
      requiresCompatibilities: s.optional(s.array(s.lazy(() => requiresCompatibilitySchema))),
      cpu: s.optional(s.string()),
      memory: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      pidMode: s.optional(s.lazy(() => pidModeAmazonEc2ContainerServiceTaskDefinitionsApiSchema)),
      ipcMode: s.optional(s.lazy(() => ipcModeAmazonEc2ContainerServiceTaskDefinitionsApiSchema)),
      proxyConfiguration: s.optional(s.lazy(() => proxyConfigurationSchema)),
      inferenceAccelerators: s.optional(s.array(s.lazy(() => inferenceAcceleratorSchema))),
      ephemeralStorage: s.optional(s.lazy(() => ephemeralStorageSchema)),
      runtimePlatform: s.optional(s.lazy(() => runtimePlatformSchema)),
      enableFaultInjection: s.optional(s.boolean()),
      trustedExecutionConfiguration: s.optional(s.lazy(() => trustedExecutionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
