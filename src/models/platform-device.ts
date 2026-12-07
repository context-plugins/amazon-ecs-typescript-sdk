import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typePlatformDeviceSchema, type TypePlatformDevice } from "./type-platform-device.js";

export type PlatformDevice = {
  /**
   * The ID for the GPU or Neuron device on the container instance. For GPUs, the available GPU IDs
   * can also be obtained on the container instance in the /var/lib/ecs/gpu/nvidia_gpu_info.json
   * file. For Neuron devices, the ID corresponds to the device index (for example, 0 for
   * /dev/neuron0).
   */
  id: string;
  /**
   * The type of device that's available on the container instance. The supported values are GPU and
   * NEURON_DEVICE.
   */
  type: TypePlatformDevice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const platformDeviceSchema: Schema<PlatformDevice> = s.object<PlatformDevice>(
  {
    id: s.string(),
    type: typePlatformDeviceSchema,
  },
  { additionalProperties: s.json() },
);
