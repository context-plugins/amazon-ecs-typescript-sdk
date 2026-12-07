import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCapacityProvider = {
  AmazonEc2ContainerServiceV20141113DeleteCapacityProvider:
    "AmazonEC2ContainerServiceV20141113.DeleteCapacityProvider",
} as const;
export type XAmzTargetDeleteCapacityProvider =
  | (typeof XAmzTargetDeleteCapacityProvider)[keyof typeof XAmzTargetDeleteCapacityProvider]
  | (string & {});

export const xAmzTargetDeleteCapacityProviderSchema: EnumSchema<XAmzTargetDeleteCapacityProvider> =
  s.enumOf<XAmzTargetDeleteCapacityProvider>(XAmzTargetDeleteCapacityProvider);
