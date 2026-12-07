import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the daemon. After you call DeleteDaemon, the status changes to DELETE_IN_PROGRESS.
 */
export const StatusDeleteDaemonResponse = {
  Active: "ACTIVE",
  DeleteInProgress: "DELETE_IN_PROGRESS",
} as const;
export type StatusDeleteDaemonResponse =
  | (typeof StatusDeleteDaemonResponse)[keyof typeof StatusDeleteDaemonResponse]
  | (string & {});

export const statusDeleteDaemonResponseSchema: EnumSchema<StatusDeleteDaemonResponse> =
  s.enumOf<StatusDeleteDaemonResponse>(StatusDeleteDaemonResponse);
