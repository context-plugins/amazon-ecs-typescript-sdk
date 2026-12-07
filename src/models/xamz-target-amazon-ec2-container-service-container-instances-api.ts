import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi = {
  AmazonEc2ContainerServiceV20141113DeregisterContainerInstance:
    "AmazonEC2ContainerServiceV20141113.DeregisterContainerInstance",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceContainerInstancesApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi>(
    XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi,
  );
