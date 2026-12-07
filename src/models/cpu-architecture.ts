import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The CPU architecture that the task runs on. If you don't specify a value, the default is X86_64.
 * Valid values: X86_64 - The x86 64-bit architecture. ARM64 - The 64-bit ARM architecture. Ensure
 * that the container image you specify supports the architecture you choose. The operating system
 * family for an Express service is always LINUX. You can't specify cpuArchitecture together with
 * taskDefinitionArn.
 */
export const CpuArchitecture = {
  X8664: "X86_64",
  Arm64: "ARM64",
} as const;
export type CpuArchitecture = (typeof CpuArchitecture)[keyof typeof CpuArchitecture] | (string & {});

export const cpuArchitectureSchema: EnumSchema<CpuArchitecture> = s.enumOf<CpuArchitecture>(CpuArchitecture);
