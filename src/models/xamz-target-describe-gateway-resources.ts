import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGatewayResources = {
  AmazonEc2ContainerServiceV20141113DescribeGatewayResources:
    "AmazonEC2ContainerServiceV20141113.DescribeGatewayResources",
} as const;
export type XAmzTargetDescribeGatewayResources =
  | (typeof XAmzTargetDescribeGatewayResources)[keyof typeof XAmzTargetDescribeGatewayResources]
  | (string & {});

export const xAmzTargetDescribeGatewayResourcesSchema: EnumSchema<XAmzTargetDescribeGatewayResources> =
  s.enumOf<XAmzTargetDescribeGatewayResources>(XAmzTargetDescribeGatewayResources);
