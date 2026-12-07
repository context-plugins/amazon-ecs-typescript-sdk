import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the gateway. After a successful delete, the status is DELETED. */
export const StatusDeleteGatewayResponse = {
  Active: "ACTIVE",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateComplete: "UPDATE_COMPLETE",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusDeleteGatewayResponse =
  | (typeof StatusDeleteGatewayResponse)[keyof typeof StatusDeleteGatewayResponse]
  | (string & {});

export const statusDeleteGatewayResponseSchema: EnumSchema<StatusDeleteGatewayResponse> =
  s.enumOf<StatusDeleteGatewayResponse>(StatusDeleteGatewayResponse);
