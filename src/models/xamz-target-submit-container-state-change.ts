import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSubmitContainerStateChange = {
  AmazonEc2ContainerServiceV20141113SubmitContainerStateChange:
    "AmazonEC2ContainerServiceV20141113.SubmitContainerStateChange",
} as const;
export type XAmzTargetSubmitContainerStateChange =
  | (typeof XAmzTargetSubmitContainerStateChange)[keyof typeof XAmzTargetSubmitContainerStateChange]
  | (string & {});

export const xAmzTargetSubmitContainerStateChangeSchema: EnumSchema<XAmzTargetSubmitContainerStateChange> =
  s.enumOf<XAmzTargetSubmitContainerStateChange>(XAmzTargetSubmitContainerStateChange);
