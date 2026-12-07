import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeServiceRevisions = {
  AmazonEc2ContainerServiceV20141113DescribeServiceRevisions:
    "AmazonEC2ContainerServiceV20141113.DescribeServiceRevisions",
} as const;
export type XAmzTargetDescribeServiceRevisions =
  | (typeof XAmzTargetDescribeServiceRevisions)[keyof typeof XAmzTargetDescribeServiceRevisions]
  | (string & {});

export const xAmzTargetDescribeServiceRevisionsSchema: EnumSchema<XAmzTargetDescribeServiceRevisions> =
  s.enumOf<XAmzTargetDescribeServiceRevisions>(XAmzTargetDescribeServiceRevisions);
