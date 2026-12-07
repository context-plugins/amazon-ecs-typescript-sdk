import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How the GPU is shared between containers. Valid values: IDLE - No containers are assigned to the
 * GPU, and all of its memory is available. NVIDIA_MPS - One or more containers share the GPU by
 * using NVIDIA Multi-Process Service (MPS). DEDICATED - One container has exclusive use of the GPU.
 */
export const SharingMode = {
  Idle: "IDLE",
  NvidiaMps: "NVIDIA_MPS",
  Dedicated: "DEDICATED",
} as const;
export type SharingMode = (typeof SharingMode)[keyof typeof SharingMode] | (string & {});

export const sharingModeSchema: EnumSchema<SharingMode> = s.enumOf<SharingMode>(SharingMode);
