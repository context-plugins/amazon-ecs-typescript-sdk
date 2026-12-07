import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListGatewayClusterAssociationsRequest = {
  Active: "ACTIVE",
  Disassociating: "DISASSOCIATING",
  Inactive: "INACTIVE",
} as const;
export type StatusListGatewayClusterAssociationsRequest =
  | (typeof StatusListGatewayClusterAssociationsRequest)[keyof typeof StatusListGatewayClusterAssociationsRequest]
  | (string & {});

export const statusListGatewayClusterAssociationsRequestSchema: EnumSchema<StatusListGatewayClusterAssociationsRequest> =
  s.enumOf<StatusListGatewayClusterAssociationsRequest>(StatusListGatewayClusterAssociationsRequest);
