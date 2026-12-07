import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceGatewayApi = {
  AmazonEc2ContainerServiceV20141113AssociateGatewayWithCluster:
    "AmazonEC2ContainerServiceV20141113.AssociateGatewayWithCluster",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceGatewayApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceGatewayApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceGatewayApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceGatewayApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceGatewayApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceGatewayApi>(XAmzTargetAmazonEc2ContainerServiceGatewayApi);
