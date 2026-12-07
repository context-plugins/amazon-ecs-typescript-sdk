import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteTaskDefinitions = {
  AmazonEc2ContainerServiceV20141113DeleteTaskDefinitions:
    "AmazonEC2ContainerServiceV20141113.DeleteTaskDefinitions",
} as const;
export type XAmzTargetDeleteTaskDefinitions =
  | (typeof XAmzTargetDeleteTaskDefinitions)[keyof typeof XAmzTargetDeleteTaskDefinitions]
  | (string & {});

export const xAmzTargetDeleteTaskDefinitionsSchema: EnumSchema<XAmzTargetDeleteTaskDefinitions> =
  s.enumOf<XAmzTargetDeleteTaskDefinitions>(XAmzTargetDeleteTaskDefinitions);
