import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The CPU architecture that the task runs on. Valid values: X86_64 - The x86 64-bit architecture.
 * ARM64 - The 64-bit ARM architecture. Different service revisions can report different
 * architectures. This value isn't returned when the service uses a customer-provided task
 * definition that doesn't specify a CPU architecture.
 */
export const CpuArchitectureExpressGatewayServiceConfiguration = {
  X8664: "X86_64",
  Arm64: "ARM64",
} as const;
export type CpuArchitectureExpressGatewayServiceConfiguration =
  | (typeof CpuArchitectureExpressGatewayServiceConfiguration)[keyof typeof CpuArchitectureExpressGatewayServiceConfiguration]
  | (string & {});

export const cpuArchitectureExpressGatewayServiceConfigurationSchema: EnumSchema<CpuArchitectureExpressGatewayServiceConfiguration> =
  s.enumOf<CpuArchitectureExpressGatewayServiceConfiguration>(
    CpuArchitectureExpressGatewayServiceConfiguration,
  );
