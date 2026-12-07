import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateGatewayFromCluster = {
  AmazonEc2ContainerServiceV20141113DisassociateGatewayFromCluster:
    "AmazonEC2ContainerServiceV20141113.DisassociateGatewayFromCluster",
} as const;
export type XAmzTargetDisassociateGatewayFromCluster =
  | (typeof XAmzTargetDisassociateGatewayFromCluster)[keyof typeof XAmzTargetDisassociateGatewayFromCluster]
  | (string & {});

export const xAmzTargetDisassociateGatewayFromClusterSchema: EnumSchema<XAmzTargetDisassociateGatewayFromCluster> =
  s.enumOf<XAmzTargetDisassociateGatewayFromCluster>(XAmzTargetDisassociateGatewayFromCluster);
