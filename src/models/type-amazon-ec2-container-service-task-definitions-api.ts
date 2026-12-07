import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource to assign to a container. */
export const TypeAmazonEc2ContainerServiceTaskDefinitionsApi = {
  Gpu: "GPU",
  InferenceAccelerator: "InferenceAccelerator",
  NeuronDevice: "NeuronDevice",
} as const;
export type TypeAmazonEc2ContainerServiceTaskDefinitionsApi =
  | (typeof TypeAmazonEc2ContainerServiceTaskDefinitionsApi)[keyof typeof TypeAmazonEc2ContainerServiceTaskDefinitionsApi]
  | (string & {});

export const typeAmazonEc2ContainerServiceTaskDefinitionsApiSchema: EnumSchema<TypeAmazonEc2ContainerServiceTaskDefinitionsApi> =
  s.enumOf<TypeAmazonEc2ContainerServiceTaskDefinitionsApi>(TypeAmazonEc2ContainerServiceTaskDefinitionsApi);
