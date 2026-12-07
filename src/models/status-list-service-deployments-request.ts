import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListServiceDeploymentsRequest = {
  Pending: "PENDING",
  Successful: "SUCCESSFUL",
  Stopped: "STOPPED",
  StopRequested: "STOP_REQUESTED",
  InProgress: "IN_PROGRESS",
  RollbackRequested: "ROLLBACK_REQUESTED",
  RollbackInProgress: "ROLLBACK_IN_PROGRESS",
  RollbackSuccessful: "ROLLBACK_SUCCESSFUL",
  RollbackFailed: "ROLLBACK_FAILED",
} as const;
export type StatusListServiceDeploymentsRequest =
  | (typeof StatusListServiceDeploymentsRequest)[keyof typeof StatusListServiceDeploymentsRequest]
  | (string & {});

export const statusListServiceDeploymentsRequestSchema: EnumSchema<StatusListServiceDeploymentsRequest> =
  s.enumOf<StatusListServiceDeploymentsRequest>(StatusListServiceDeploymentsRequest);
