import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateContainerInstancesState = {
  AmazonEc2ContainerServiceV20141113UpdateContainerInstancesState:
    "AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState",
} as const;
export type XAmzTargetUpdateContainerInstancesState =
  | (typeof XAmzTargetUpdateContainerInstancesState)[keyof typeof XAmzTargetUpdateContainerInstancesState]
  | (string & {});

export const xAmzTargetUpdateContainerInstancesStateSchema: EnumSchema<XAmzTargetUpdateContainerInstancesState> =
  s.enumOf<XAmzTargetUpdateContainerInstancesState>(XAmzTargetUpdateContainerInstancesState);
