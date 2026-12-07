import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTaskDefinitions = {
  AmazonEc2ContainerServiceV20141113ListTaskDefinitions:
    "AmazonEC2ContainerServiceV20141113.ListTaskDefinitions",
} as const;
export type XAmzTargetListTaskDefinitions =
  | (typeof XAmzTargetListTaskDefinitions)[keyof typeof XAmzTargetListTaskDefinitions]
  | (string & {});

export const xAmzTargetListTaskDefinitionsSchema: EnumSchema<XAmzTargetListTaskDefinitions> =
  s.enumOf<XAmzTargetListTaskDefinitions>(XAmzTargetListTaskDefinitions);
