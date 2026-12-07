import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTaskDefinitionFamilies = {
  AmazonEc2ContainerServiceV20141113ListTaskDefinitionFamilies:
    "AmazonEC2ContainerServiceV20141113.ListTaskDefinitionFamilies",
} as const;
export type XAmzTargetListTaskDefinitionFamilies =
  | (typeof XAmzTargetListTaskDefinitionFamilies)[keyof typeof XAmzTargetListTaskDefinitionFamilies]
  | (string & {});

export const xAmzTargetListTaskDefinitionFamiliesSchema: EnumSchema<XAmzTargetListTaskDefinitionFamilies> =
  s.enumOf<XAmzTargetListTaskDefinitionFamilies>(XAmzTargetListTaskDefinitionFamilies);
