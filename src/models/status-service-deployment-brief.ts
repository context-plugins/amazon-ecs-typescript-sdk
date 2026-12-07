import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the service deployment */
export const StatusServiceDeploymentBrief = {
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
export type StatusServiceDeploymentBrief =
  | (typeof StatusServiceDeploymentBrief)[keyof typeof StatusServiceDeploymentBrief]
  | (string & {});

export const statusServiceDeploymentBriefSchema: EnumSchema<StatusServiceDeploymentBrief> =
  s.enumOf<StatusServiceDeploymentBrief>(StatusServiceDeploymentBrief);
