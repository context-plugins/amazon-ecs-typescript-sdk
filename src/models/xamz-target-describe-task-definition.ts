import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTaskDefinition = {
  AmazonEc2ContainerServiceV20141113DescribeTaskDefinition:
    "AmazonEC2ContainerServiceV20141113.DescribeTaskDefinition",
} as const;
export type XAmzTargetDescribeTaskDefinition =
  | (typeof XAmzTargetDescribeTaskDefinition)[keyof typeof XAmzTargetDescribeTaskDefinition]
  | (string & {});

export const xAmzTargetDescribeTaskDefinitionSchema: EnumSchema<XAmzTargetDescribeTaskDefinition> =
  s.enumOf<XAmzTargetDescribeTaskDefinition>(XAmzTargetDescribeTaskDefinition);
