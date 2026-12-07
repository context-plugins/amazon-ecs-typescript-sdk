import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeContainerInstances = {
  AmazonEc2ContainerServiceV20141113DescribeContainerInstances:
    "AmazonEC2ContainerServiceV20141113.DescribeContainerInstances",
} as const;
export type XAmzTargetDescribeContainerInstances =
  | (typeof XAmzTargetDescribeContainerInstances)[keyof typeof XAmzTargetDescribeContainerInstances]
  | (string & {});

export const xAmzTargetDescribeContainerInstancesSchema: EnumSchema<XAmzTargetDescribeContainerInstances> =
  s.enumOf<XAmzTargetDescribeContainerInstances>(XAmzTargetDescribeContainerInstances);
