import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateExpressGatewayService = {
  AmazonEc2ContainerServiceV20141113UpdateExpressGatewayService:
    "AmazonEC2ContainerServiceV20141113.UpdateExpressGatewayService",
} as const;
export type XAmzTargetUpdateExpressGatewayService =
  | (typeof XAmzTargetUpdateExpressGatewayService)[keyof typeof XAmzTargetUpdateExpressGatewayService]
  | (string & {});

export const xAmzTargetUpdateExpressGatewayServiceSchema: EnumSchema<XAmzTargetUpdateExpressGatewayService> =
  s.enumOf<XAmzTargetUpdateExpressGatewayService>(XAmzTargetUpdateExpressGatewayService);
