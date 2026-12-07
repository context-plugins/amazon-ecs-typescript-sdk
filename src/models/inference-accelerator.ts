import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InferenceAccelerator = {
  /**
   * The Elastic Inference accelerator device name. The deviceName must also be referenced in a
   * container definition as a ResourceRequirement.
   */
  deviceName: string;
  /** The Elastic Inference accelerator type to use. */
  deviceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceAcceleratorSchema: Schema<InferenceAccelerator> = s.object<InferenceAccelerator>(
  {
    deviceName: s.string(),
    deviceType: s.string(),
  },
  { additionalProperties: s.json() },
);
