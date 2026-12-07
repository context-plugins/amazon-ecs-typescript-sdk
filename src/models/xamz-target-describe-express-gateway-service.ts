import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeExpressGatewayService = {
  AmazonEc2ContainerServiceV20141113DescribeExpressGatewayService:
    "AmazonEC2ContainerServiceV20141113.DescribeExpressGatewayService",
} as const;
export type XAmzTargetDescribeExpressGatewayService =
  | (typeof XAmzTargetDescribeExpressGatewayService)[keyof typeof XAmzTargetDescribeExpressGatewayService]
  | (string & {});

export const xAmzTargetDescribeExpressGatewayServiceSchema: EnumSchema<XAmzTargetDescribeExpressGatewayService> =
  s.enumOf<XAmzTargetDescribeExpressGatewayService>(XAmzTargetDescribeExpressGatewayService);
