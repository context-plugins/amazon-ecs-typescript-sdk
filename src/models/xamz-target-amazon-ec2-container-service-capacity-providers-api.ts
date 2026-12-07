import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi = {
  AmazonEc2ContainerServiceV20141113DescribeCapacityProviders:
    "AmazonEC2ContainerServiceV20141113.DescribeCapacityProviders",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceCapacityProvidersApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi>(
    XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi,
  );
