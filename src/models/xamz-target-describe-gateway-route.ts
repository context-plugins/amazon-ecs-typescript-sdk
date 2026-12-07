import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGatewayRoute = {
  AmazonEc2ContainerServiceV20141113DescribeGatewayRoute:
    "AmazonEC2ContainerServiceV20141113.DescribeGatewayRoute",
} as const;
export type XAmzTargetDescribeGatewayRoute =
  | (typeof XAmzTargetDescribeGatewayRoute)[keyof typeof XAmzTargetDescribeGatewayRoute]
  | (string & {});

export const xAmzTargetDescribeGatewayRouteSchema: EnumSchema<XAmzTargetDescribeGatewayRoute> =
  s.enumOf<XAmzTargetDescribeGatewayRoute>(XAmzTargetDescribeGatewayRoute);
