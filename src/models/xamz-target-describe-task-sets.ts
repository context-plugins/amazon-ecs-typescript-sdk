import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTaskSets = {
  AmazonEc2ContainerServiceV20141113DescribeTaskSets: "AmazonEC2ContainerServiceV20141113.DescribeTaskSets",
} as const;
export type XAmzTargetDescribeTaskSets =
  | (typeof XAmzTargetDescribeTaskSets)[keyof typeof XAmzTargetDescribeTaskSets]
  | (string & {});

export const xAmzTargetDescribeTaskSetsSchema: EnumSchema<XAmzTargetDescribeTaskSets> =
  s.enumOf<XAmzTargetDescribeTaskSets>(XAmzTargetDescribeTaskSets);
