import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCapacityProvider = {
  AmazonEc2ContainerServiceV20141113CreateCapacityProvider:
    "AmazonEC2ContainerServiceV20141113.CreateCapacityProvider",
} as const;
export type XAmzTargetCreateCapacityProvider =
  | (typeof XAmzTargetCreateCapacityProvider)[keyof typeof XAmzTargetCreateCapacityProvider]
  | (string & {});

export const xAmzTargetCreateCapacityProviderSchema: EnumSchema<XAmzTargetCreateCapacityProvider> =
  s.enumOf<XAmzTargetCreateCapacityProvider>(XAmzTargetCreateCapacityProvider);
