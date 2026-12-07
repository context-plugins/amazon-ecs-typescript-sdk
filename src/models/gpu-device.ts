import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sharingModeSchema, type SharingMode } from "./sharing-mode.js";

export type GpuDevice = {
  /**
   * The ID of the GPU. This ID matches the GPU IDs in the gpuIds of the containers that Amazon ECS
   * assigned to the GPU.
   */
  gpuId?: string;
  /**
   * How the GPU is shared between containers. Valid values: IDLE - No containers are assigned to
   * the GPU, and all of its memory is available. NVIDIA_MPS - One or more containers share the GPU
   * by using NVIDIA Multi-Process Service (MPS). DEDICATED - One container has exclusive use of the
   * GPU.
   */
  sharingMode?: SharingMode;
  /**
   * The total amount of GPU memory, in MiB, that the Amazon ECS container agent reported for the
   * GPU. This is the memory that's available to containers, and it can be less than the nominal
   * memory of the GPU.
   */
  totalMemoryInMiB?: number;
  /**
   * The amount of GPU memory, in MiB, that's available to allocate to new containers that use the
   * nvidiaMps sharing strategy. Amazon ECS calculates this value from the memory that it allocated
   * to containers on the GPU, not from the memory that the containers use.
   */
  remainingMemoryInMiB?: number;
  /**
   * The number of containers that Amazon ECS assigned to the GPU. This value is 0 when the sharing
   * mode is IDLE and 1 when the sharing mode is DEDICATED. Amazon ECS counts the containers that it
   * assigned to the GPU, not the processes that are running on it.
   */
  containerCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gpuDeviceSchema: Schema<GpuDevice> = s.object<GpuDevice>(
  {
    gpuId: s.optional(s.string()),
    sharingMode: s.optional(s.lazy(() => sharingModeSchema)),
    totalMemoryInMiB: s.optional(s.int()),
    remainingMemoryInMiB: s.optional(s.int()),
    containerCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
