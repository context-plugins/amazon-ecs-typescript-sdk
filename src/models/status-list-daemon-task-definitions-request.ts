import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The daemon task definition status to filter the ListDaemonTaskDefinitions results with. By
 * default, only ACTIVE daemon task definitions are listed. If you set this parameter to
 * DELETE_IN_PROGRESS, only daemon task definitions that are in the process of being deleted are
 * listed. If you set this parameter to ALL, all daemon task definitions are listed regardless of
 * status.
 */
export const StatusListDaemonTaskDefinitionsRequest = {
  Active: "ACTIVE",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  All: "ALL",
} as const;
export type StatusListDaemonTaskDefinitionsRequest =
  | (typeof StatusListDaemonTaskDefinitionsRequest)[keyof typeof StatusListDaemonTaskDefinitionsRequest]
  | (string & {});

export const statusListDaemonTaskDefinitionsRequestSchema: EnumSchema<StatusListDaemonTaskDefinitionsRequest> =
  s.enumOf<StatusListDaemonTaskDefinitionsRequest>(StatusListDaemonTaskDefinitionsRequest);
