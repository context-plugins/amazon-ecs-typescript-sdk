import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGateway = {
  AmazonEc2ContainerServiceV20141113DescribeGateway: "AmazonEC2ContainerServiceV20141113.DescribeGateway",
} as const;
export type XAmzTargetDescribeGateway =
  | (typeof XAmzTargetDescribeGateway)[keyof typeof XAmzTargetDescribeGateway]
  | (string & {});

export const xAmzTargetDescribeGatewaySchema: EnumSchema<XAmzTargetDescribeGateway> =
  s.enumOf<XAmzTargetDescribeGateway>(XAmzTargetDescribeGateway);
