import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateGateway = {
  AmazonEc2ContainerServiceV20141113UpdateGateway: "AmazonEC2ContainerServiceV20141113.UpdateGateway",
} as const;
export type XAmzTargetUpdateGateway =
  | (typeof XAmzTargetUpdateGateway)[keyof typeof XAmzTargetUpdateGateway]
  | (string & {});

export const xAmzTargetUpdateGatewaySchema: EnumSchema<XAmzTargetUpdateGateway> =
  s.enumOf<XAmzTargetUpdateGateway>(XAmzTargetUpdateGateway);
