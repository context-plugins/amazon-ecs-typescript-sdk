import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of device that's available on the container instance. The supported values are GPU and
 * NEURON_DEVICE.
 */
export const TypePlatformDevice = {
  Gpu: "GPU",
  NeuronDevice: "NEURON_DEVICE",
} as const;
export type TypePlatformDevice = (typeof TypePlatformDevice)[keyof typeof TypePlatformDevice] | (string & {});

export const typePlatformDeviceSchema: EnumSchema<TypePlatformDevice> =
  s.enumOf<TypePlatformDevice>(TypePlatformDevice);
