import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The CPU architecture. You can run your Linux tasks on an ARM-based platform by setting the value
 * to ARM64. This option is available for tasks that run on Linux Amazon EC2 instance, Amazon ECS
 * Managed Instances, or Linux containers on Fargate.
 */
export const CpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApi = {
  X8664: "X86_64",
  Arm64: "ARM64",
} as const;
export type CpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApi =
  | (typeof CpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApi)[keyof typeof CpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApi]
  | (string & {});

export const cpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApiSchema: EnumSchema<CpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApi> =
  s.enumOf<CpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApi>(
    CpuArchitectureAmazonEc2ContainerServiceTaskDefinitionsApi,
  );
