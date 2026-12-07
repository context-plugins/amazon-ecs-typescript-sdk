import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListGatewayRoutesRequest = {
  Active: "ACTIVE",
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateFailed: "UPDATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusListGatewayRoutesRequest =
  | (typeof StatusListGatewayRoutesRequest)[keyof typeof StatusListGatewayRoutesRequest]
  | (string & {});

export const statusListGatewayRoutesRequestSchema: EnumSchema<StatusListGatewayRoutesRequest> =
  s.enumOf<StatusListGatewayRoutesRequest>(StatusListGatewayRoutesRequest);
