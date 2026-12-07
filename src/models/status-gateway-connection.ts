import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the gateway route for the connection. */
export const StatusGatewayConnection = {
  Active: "ACTIVE",
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateFailed: "UPDATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusGatewayConnection =
  | (typeof StatusGatewayConnection)[keyof typeof StatusGatewayConnection]
  | (string & {});

export const statusGatewayConnectionSchema: EnumSchema<StatusGatewayConnection> =
  s.enumOf<StatusGatewayConnection>(StatusGatewayConnection);
