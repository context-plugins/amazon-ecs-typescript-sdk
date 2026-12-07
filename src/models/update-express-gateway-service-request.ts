import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cpuArchitectureUpdateExpressGatewayServiceRequestSchema,
  type CpuArchitectureUpdateExpressGatewayServiceRequest,
} from "./cpu-architecture-update-express-gateway-service-request.js";
import { expressGatewayContainerSchema, type ExpressGatewayContainer } from "./express-gateway-container.js";
import {
  expressGatewayScalingTargetSchema,
  type ExpressGatewayScalingTarget,
} from "./express-gateway-scaling-target.js";
import {
  expressGatewayServiceNetworkConfigurationSchema,
  type ExpressGatewayServiceNetworkConfiguration,
} from "./express-gateway-service-network-configuration.js";

export type UpdateExpressGatewayServiceRequest = {
  /** The Amazon Resource Name (ARN) of the Express service to update. */
  serviceArn: string;
  /** The Amazon Resource Name (ARN) of the task execution role for the Express service. */
  executionRoleArn?: string;
  /** The path on the container for Application Load Balancer health checks. */
  healthCheckPath?: string;
  primaryContainer?: ExpressGatewayContainer;
  /** The Amazon Resource Name (ARN) of the IAM role for containers in this task. */
  taskRoleArn?: string;
  networkConfiguration?: ExpressGatewayServiceNetworkConfiguration;
  /** The number of CPU units used by the task. */
  cpu?: string;
  /** The amount of memory (in MiB) used by the task. */
  memory?: string;
  /**
   * The CPU architecture that the task runs on. If you don't specify a value, the service keeps its
   * current architecture. Valid values: X86_64 - The x86 64-bit architecture. ARM64 - The 64-bit
   * ARM architecture. Changing the architecture starts a new deployment that replaces the running
   * tasks. Ensure that the container image you specify supports the architecture you choose. The
   * operating system family for an Express service is always LINUX. You can't specify
   * cpuArchitecture together with taskDefinitionArn.
   */
  cpuArchitecture?: CpuArchitectureUpdateExpressGatewayServiceRequest;
  scalingTarget?: ExpressGatewayScalingTarget;
  /**
   * The Amazon Resource Name (ARN) of a task definition to use to update the Express Gateway
   * service. This allows you to manage your own task definition, giving you more control over the
   * service configuration such as adding sidecar containers. The task definition must have a
   * container named Main with a single TCP port mapping that includes a container port and port
   * name. The task definition must also have FARGATE compatibility. If you provide a task
   * definition ARN, you cannot also specify primaryContainer, executionRoleArn, taskRoleArn, cpu,
   * memory, or cpuArchitecture.
   */
  taskDefinitionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateExpressGatewayServiceRequestSchema: Schema<UpdateExpressGatewayServiceRequest> =
  s.object<UpdateExpressGatewayServiceRequest>(
    {
      serviceArn: s.string(),
      executionRoleArn: s.optional(s.string()),
      healthCheckPath: s.optional(s.string()),
      primaryContainer: s.optional(s.lazy(() => expressGatewayContainerSchema)),
      taskRoleArn: s.optional(s.string()),
      networkConfiguration: s.optional(s.lazy(() => expressGatewayServiceNetworkConfigurationSchema)),
      cpu: s.optional(s.string()),
      memory: s.optional(s.string()),
      cpuArchitecture: s.optional(s.lazy(() => cpuArchitectureUpdateExpressGatewayServiceRequestSchema)),
      scalingTarget: s.optional(s.lazy(() => expressGatewayScalingTargetSchema)),
      taskDefinitionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
