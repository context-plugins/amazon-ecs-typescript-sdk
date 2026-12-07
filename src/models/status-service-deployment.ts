import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The service deployment state. */
export const StatusServiceDeployment = {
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
export type StatusServiceDeployment =
  | (typeof StatusServiceDeployment)[keyof typeof StatusServiceDeployment]
  | (string & {});

export const statusServiceDeploymentSchema: EnumSchema<StatusServiceDeployment> =
  s.enumOf<StatusServiceDeployment>(StatusServiceDeployment);
