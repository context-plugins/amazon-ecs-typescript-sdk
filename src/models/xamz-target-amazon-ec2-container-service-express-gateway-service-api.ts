import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi = {
  AmazonEc2ContainerServiceV20141113CreateExpressGatewayService:
    "AmazonEC2ContainerServiceV20141113.CreateExpressGatewayService",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi>(
    XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi,
  );
