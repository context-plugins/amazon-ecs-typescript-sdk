import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGatewayClusterAssociations = {
  AmazonEc2ContainerServiceV20141113ListGatewayClusterAssociations:
    "AmazonEC2ContainerServiceV20141113.ListGatewayClusterAssociations",
} as const;
export type XAmzTargetListGatewayClusterAssociations =
  | (typeof XAmzTargetListGatewayClusterAssociations)[keyof typeof XAmzTargetListGatewayClusterAssociations]
  | (string & {});

export const xAmzTargetListGatewayClusterAssociationsSchema: EnumSchema<XAmzTargetListGatewayClusterAssociations> =
  s.enumOf<XAmzTargetListGatewayClusterAssociations>(XAmzTargetListGatewayClusterAssociations);
