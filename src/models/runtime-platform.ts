import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApiSchema,
  type CpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApi,
} from "./cpu-architecture-amazon-ec2-container-service-task-definitions-api.js";
import { operatingSystemFamilySchema, type OperatingSystemFamily } from "./operating-system-family.js";

export type RuntimePlatform = {
  /**
   * The CPU architecture. You can run your Linux tasks on an ARM-based platform by setting the
   * value to ARM64. This option is available for tasks that run on Linux Amazon EC2 instance,
   * Amazon ECS Managed Instances, or Linux containers on Fargate.
   */
  cpuArchitecture?: CpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApi;
  /** The operating system. */
  operatingSystemFamily?: OperatingSystemFamily;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimePlatformSchema: Schema<RuntimePlatform> = s.object<RuntimePlatform>(
  {
    cpuArchitecture: s.optional(
      s.lazy(() => cpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApiSchema),
    ),
    operatingSystemFamily: s.optional(s.lazy(() => operatingSystemFamilySchema)),
  },
  { additionalProperties: s.json() },
);
