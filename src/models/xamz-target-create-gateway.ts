import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateGateway = {
  AmazonEc2ContainerServiceV20141113CreateGateway: "AmazonEC2ContainerServiceV20141113.CreateGateway",
} as const;
export type XAmzTargetCreateGateway =
  | (typeof XAmzTargetCreateGateway)[keyof typeof XAmzTargetCreateGateway]
  | (string & {});

export const xAmzTargetCreateGatewaySchema: EnumSchema<XAmzTargetCreateGateway> =
  s.enumOf<XAmzTargetCreateGateway>(XAmzTargetCreateGateway);
