import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the gateway. After a successful update request, the status is UPDATE_IN_PROGRESS.
 */
export const StatusUpdateGatewayResponse = {
  Active: "ACTIVE",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateComplete: "UPDATE_COMPLETE",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusUpdateGatewayResponse =
  | (typeof StatusUpdateGatewayResponse)[keyof typeof StatusUpdateGatewayResponse]
  | (string & {});

export const statusUpdateGatewayResponseSchema: EnumSchema<StatusUpdateGatewayResponse> =
  s.enumOf<StatusUpdateGatewayResponse>(StatusUpdateGatewayResponse);
