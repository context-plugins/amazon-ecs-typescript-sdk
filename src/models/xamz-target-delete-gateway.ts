import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteGateway = {
  AmazonEc2ContainerServiceV20141113DeleteGateway: "AmazonEC2ContainerServiceV20141113.DeleteGateway",
} as const;
export type XAmzTargetDeleteGateway =
  | (typeof XAmzTargetDeleteGateway)[keyof typeof XAmzTargetDeleteGateway]
  | (string & {});

export const xAmzTargetDeleteGatewaySchema: EnumSchema<XAmzTargetDeleteGateway> =
  s.enumOf<XAmzTargetDeleteGateway>(XAmzTargetDeleteGateway);
