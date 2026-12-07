import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListDaemonDeploymentsRequest = {
  Pending: "PENDING",
  Successful: "SUCCESSFUL",
  Stopped: "STOPPED",
  StopRequested: "STOP_REQUESTED",
  InProgress: "IN_PROGRESS",
  RollbackInProgress: "ROLLBACK_IN_PROGRESS",
  RollbackSuccessful: "ROLLBACK_SUCCESSFUL",
  RollbackFailed: "ROLLBACK_FAILED",
} as const;
export type StatusListDaemonDeploymentsRequest =
  | (typeof StatusListDaemonDeploymentsRequest)[keyof typeof StatusListDaemonDeploymentsRequest]
  | (string & {});

export const statusListDaemonDeploymentsRequestSchema: EnumSchema<StatusListDaemonDeploymentsRequest> =
  s.enumOf<StatusListDaemonDeploymentsRequest>(StatusListDaemonDeploymentsRequest);
