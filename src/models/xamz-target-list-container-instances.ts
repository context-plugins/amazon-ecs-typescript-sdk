import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContainerInstances = {
  AmazonEc2ContainerServiceV20141113ListContainerInstances:
    "AmazonEC2ContainerServiceV20141113.ListContainerInstances",
} as const;
export type XAmzTargetListContainerInstances =
  | (typeof XAmzTargetListContainerInstances)[keyof typeof XAmzTargetListContainerInstances]
  | (string & {});

export const xAmzTargetListContainerInstancesSchema: EnumSchema<XAmzTargetListContainerInstances> =
  s.enumOf<XAmzTargetListContainerInstances>(XAmzTargetListContainerInstances);
