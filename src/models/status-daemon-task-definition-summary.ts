import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the daemon task definition. */
export const StatusDaemonTaskDefinitionSummary = {
  Active: "ACTIVE",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  Deleted: "DELETED",
} as const;
export type StatusDaemonTaskDefinitionSummary =
  | (typeof StatusDaemonTaskDefinitionSummary)[keyof typeof StatusDaemonTaskDefinitionSummary]
  | (string & {});

export const statusDaemonTaskDefinitionSummarySchema: EnumSchema<StatusDaemonTaskDefinitionSummary> =
  s.enumOf<StatusDaemonTaskDefinitionSummary>(StatusDaemonTaskDefinitionSummary);
