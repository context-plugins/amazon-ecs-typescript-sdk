import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteExpressGatewayService = {
  AmazonEc2ContainerServiceV20141113DeleteExpressGatewayService:
    "AmazonEC2ContainerServiceV20141113.DeleteExpressGatewayService",
} as const;
export type XAmzTargetDeleteExpressGatewayService =
  | (typeof XAmzTargetDeleteExpressGatewayService)[keyof typeof XAmzTargetDeleteExpressGatewayService]
  | (string & {});

export const xAmzTargetDeleteExpressGatewayServiceSchema: EnumSchema<XAmzTargetDeleteExpressGatewayService> =
  s.enumOf<XAmzTargetDeleteExpressGatewayService>(XAmzTargetDeleteExpressGatewayService);
