import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the association. After a successful request, the status is DISASSOCIATING until all
 * routes are removed, after which the association is deleted.
 */
export const StatusDisassociateGatewayFromClusterResponse = {
  Active: "ACTIVE",
  Disassociating: "DISASSOCIATING",
  Inactive: "INACTIVE",
} as const;
export type StatusDisassociateGatewayFromClusterResponse =
  | (typeof StatusDisassociateGatewayFromClusterResponse)[keyof typeof StatusDisassociateGatewayFromClusterResponse]
  | (string & {});

export const statusDisassociateGatewayFromClusterResponseSchema: EnumSchema<StatusDisassociateGatewayFromClusterResponse> =
  s.enumOf<StatusDisassociateGatewayFromClusterResponse>(StatusDisassociateGatewayFromClusterResponse);
