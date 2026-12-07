import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGateways = {
  AmazonEc2ContainerServiceV20141113ListGateways: "AmazonEC2ContainerServiceV20141113.ListGateways",
} as const;
export type XAmzTargetListGateways =
  | (typeof XAmzTargetListGateways)[keyof typeof XAmzTargetListGateways]
  | (string & {});

export const xAmzTargetListGatewaysSchema: EnumSchema<XAmzTargetListGateways> =
  s.enumOf<XAmzTargetListGateways>(XAmzTargetListGateways);
