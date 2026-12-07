import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGatewayRoutes = {
  AmazonEc2ContainerServiceV20141113ListGatewayRoutes: "AmazonEC2ContainerServiceV20141113.ListGatewayRoutes",
} as const;
export type XAmzTargetListGatewayRoutes =
  | (typeof XAmzTargetListGatewayRoutes)[keyof typeof XAmzTargetListGatewayRoutes]
  | (string & {});

export const xAmzTargetListGatewayRoutesSchema: EnumSchema<XAmzTargetListGatewayRoutes> =
  s.enumOf<XAmzTargetListGatewayRoutes>(XAmzTargetListGatewayRoutes);
