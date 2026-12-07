import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTaskSet = {
  AmazonEc2ContainerServiceV20141113UpdateTaskSet: "AmazonEC2ContainerServiceV20141113.UpdateTaskSet",
} as const;
export type XAmzTargetUpdateTaskSet =
  | (typeof XAmzTargetUpdateTaskSet)[keyof typeof XAmzTargetUpdateTaskSet]
  | (string & {});

export const xAmzTargetUpdateTaskSetSchema: EnumSchema<XAmzTargetUpdateTaskSet> =
  s.enumOf<XAmzTargetUpdateTaskSet>(XAmzTargetUpdateTaskSet);
