import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteTaskSet = {
  AmazonEc2ContainerServiceV20141113DeleteTaskSet: "AmazonEC2ContainerServiceV20141113.DeleteTaskSet",
} as const;
export type XAmzTargetDeleteTaskSet =
  | (typeof XAmzTargetDeleteTaskSet)[keyof typeof XAmzTargetDeleteTaskSet]
  | (string & {});

export const xAmzTargetDeleteTaskSetSchema: EnumSchema<XAmzTargetDeleteTaskSet> =
  s.enumOf<XAmzTargetDeleteTaskSet>(XAmzTargetDeleteTaskSet);
