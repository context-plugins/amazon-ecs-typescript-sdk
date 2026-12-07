import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The task definition status to filter the ListTaskDefinitions results with. By default, only
 * ACTIVE task definitions are listed. By setting this parameter to INACTIVE, you can view task
 * definitions that are INACTIVE as long as an active task or service still references them. If you
 * paginate the resulting output, be sure to keep the status value constant in each subsequent
 * request.
 */
export const StatusListTaskDefinitionsRequest = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  DeleteInProgress: "DELETE_IN_PROGRESS",
} as const;
export type StatusListTaskDefinitionsRequest =
  | (typeof StatusListTaskDefinitionsRequest)[keyof typeof StatusListTaskDefinitionsRequest]
  | (string & {});

export const statusListTaskDefinitionsRequestSchema: EnumSchema<StatusListTaskDefinitionsRequest> =
  s.enumOf<StatusListTaskDefinitionsRequest>(StatusListTaskDefinitionsRequest);
