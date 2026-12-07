import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterContainerInstance = {
  AmazonEc2ContainerServiceV20141113RegisterContainerInstance:
    "AmazonEC2ContainerServiceV20141113.RegisterContainerInstance",
} as const;
export type XAmzTargetRegisterContainerInstance =
  | (typeof XAmzTargetRegisterContainerInstance)[keyof typeof XAmzTargetRegisterContainerInstance]
  | (string & {});

export const xAmzTargetRegisterContainerInstanceSchema: EnumSchema<XAmzTargetRegisterContainerInstance> =
  s.enumOf<XAmzTargetRegisterContainerInstance>(XAmzTargetRegisterContainerInstance);
