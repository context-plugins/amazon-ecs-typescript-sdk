import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuntimePlatformOverride = {
  /**
   * The CPU architecture that tasks in this service revision run on. This value might differ from
   * the architecture declared in the task definition—for example, when Amazon ECS detects an
   * architecture mismatch during an Amazon ECS Express deployment and runs tasks on a different
   * architecture. You can't set this value. Valid values: X86_64 - The x86 64-bit architecture.
   * ARM64 - The 64-bit ARM architecture.
   */
  cpuArchitecture?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimePlatformOverrideSchema: Schema<RuntimePlatformOverride> =
  s.object<RuntimePlatformOverride>(
    {
      cpuArchitecture: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
