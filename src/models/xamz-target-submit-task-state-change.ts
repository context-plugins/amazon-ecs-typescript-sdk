import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSubmitTaskStateChange = {
  AmazonEc2ContainerServiceV20141113SubmitTaskStateChange:
    "AmazonEC2ContainerServiceV20141113.SubmitTaskStateChange",
} as const;
export type XAmzTargetSubmitTaskStateChange =
  | (typeof XAmzTargetSubmitTaskStateChange)[keyof typeof XAmzTargetSubmitTaskStateChange]
  | (string & {});

export const xAmzTargetSubmitTaskStateChangeSchema: EnumSchema<XAmzTargetSubmitTaskStateChange> =
  s.enumOf<XAmzTargetSubmitTaskStateChange>(XAmzTargetSubmitTaskStateChange);
