import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListGatewaysRequest = {
  Active: "ACTIVE",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateComplete: "UPDATE_COMPLETE",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusListGatewaysRequest =
  | (typeof StatusListGatewaysRequest)[keyof typeof StatusListGatewaysRequest]
  | (string & {});

export const statusListGatewaysRequestSchema: EnumSchema<StatusListGatewaysRequest> =
  s.enumOf<StatusListGatewaysRequest>(StatusListGatewaysRequest);
