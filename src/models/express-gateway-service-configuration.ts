import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cpuArchitectureExpressGatewayServiceConfigurationSchema,
  type CpuArchitectureExpressGatewayServiceConfiguration,
} from "./cpu-architecture-express-gateway-service-configuration.js";
import { expressGatewayContainerSchema, type ExpressGatewayContainer } from "./express-gateway-container.js";
import {
  expressGatewayScalingTargetSchema,
  type ExpressGatewayScalingTarget,
} from "./express-gateway-scaling-target.js";
import {
  expressGatewayServiceNetworkConfigurationSchema,
  type ExpressGatewayServiceNetworkConfiguration,
} from "./express-gateway-service-network-configuration.js";
import { ingressPathSummarySchema, type IngressPathSummary } from "./ingress-path-summary.js";

export type ExpressGatewayServiceConfiguration = {
  /** The ARN of the service revision. */
  serviceRevisionArn?: string;
  /** The ARN of the task execution role for the service revision. */
  executionRoleArn?: string;
  /** The ARN of the task role for the service revision. */
  taskRoleArn?: string;
  /**
   * The ARN of the task definition used by this service revision. This is present for all Express
   * services and reflects the task definition in use, whether managed by Amazon ECS or provided by
   * the customer.
   */
  taskDefinitionArn?: string;
  /** The CPU allocation for tasks in this service revision. */
  cpu?: string;
  /** The memory allocation for tasks in this service revision. */
  memory?: string;
  /**
   * The CPU architecture that the task runs on. Valid values: X86_64 - The x86 64-bit architecture.
   * ARM64 - The 64-bit ARM architecture. Different service revisions can report different
   * architectures. This value isn't returned when the service uses a customer-provided task
   * definition that doesn't specify a CPU architecture.
   */
  cpuArchitecture?: CpuArchitectureExpressGatewayServiceConfiguration;
  networkConfiguration?: ExpressGatewayServiceNetworkConfiguration;
  /** The health check path for this service revision. */
  healthCheckPath?: string;
  primaryContainer?: ExpressGatewayContainer;
  scalingTarget?: ExpressGatewayScalingTarget;
  /** The entry point into this service revision. */
  ingressPaths?: IngressPathSummary[];
  /** The Unix timestamp for when this service revision was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressGatewayServiceConfigurationSchema: Schema<ExpressGatewayServiceConfiguration> =
  s.object<ExpressGatewayServiceConfiguration>(
    {
      serviceRevisionArn: s.optional(s.string()),
      executionRoleArn: s.optional(s.string()),
      taskRoleArn: s.optional(s.string()),
      taskDefinitionArn: s.optional(s.string()),
      cpu: s.optional(s.string()),
      memory: s.optional(s.string()),
      cpuArchitecture: s.optional(s.lazy(() => cpuArchitectureExpressGatewayServiceConfigurationSchema)),
      networkConfiguration: s.optional(s.lazy(() => expressGatewayServiceNetworkConfigurationSchema)),
      healthCheckPath: s.optional(s.string()),
      primaryContainer: s.optional(s.lazy(() => expressGatewayContainerSchema)),
      scalingTarget: s.optional(s.lazy(() => expressGatewayScalingTargetSchema)),
      ingressPaths: s.optional(s.array(s.lazy(() => ingressPathSummarySchema))),
      createdAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
