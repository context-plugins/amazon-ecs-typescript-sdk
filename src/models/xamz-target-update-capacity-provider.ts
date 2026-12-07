import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCapacityProvider = {
  AmazonEc2ContainerServiceV20141113UpdateCapacityProvider:
    "AmazonEC2ContainerServiceV20141113.UpdateCapacityProvider",
} as const;
export type XAmzTargetUpdateCapacityProvider =
  | (typeof XAmzTargetUpdateCapacityProvider)[keyof typeof XAmzTargetUpdateCapacityProvider]
  | (string & {});

export const xAmzTargetUpdateCapacityProviderSchema: EnumSchema<XAmzTargetUpdateCapacityProvider> =
  s.enumOf<XAmzTargetUpdateCapacityProvider>(XAmzTargetUpdateCapacityProvider);
