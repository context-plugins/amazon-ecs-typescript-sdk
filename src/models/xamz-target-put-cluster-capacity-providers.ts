import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutClusterCapacityProviders = {
  AmazonEc2ContainerServiceV20141113PutClusterCapacityProviders:
    "AmazonEC2ContainerServiceV20141113.PutClusterCapacityProviders",
} as const;
export type XAmzTargetPutClusterCapacityProviders =
  | (typeof XAmzTargetPutClusterCapacityProviders)[keyof typeof XAmzTargetPutClusterCapacityProviders]
  | (string & {});

export const xAmzTargetPutClusterCapacityProvidersSchema: EnumSchema<XAmzTargetPutClusterCapacityProviders> =
  s.enumOf<XAmzTargetPutClusterCapacityProviders>(XAmzTargetPutClusterCapacityProviders);
