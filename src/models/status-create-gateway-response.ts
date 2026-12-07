import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the gateway. A newly created gateway is always ACTIVE. */
export const StatusCreateGatewayResponse = {
  Active: "ACTIVE",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateComplete: "UPDATE_COMPLETE",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusCreateGatewayResponse =
  | (typeof StatusCreateGatewayResponse)[keyof typeof StatusCreateGatewayResponse]
  | (string & {});

export const statusCreateGatewayResponseSchema: EnumSchema<StatusCreateGatewayResponse> =
  s.enumOf<StatusCreateGatewayResponse>(StatusCreateGatewayResponse);
