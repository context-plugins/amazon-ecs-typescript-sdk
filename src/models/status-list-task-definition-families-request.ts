import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The task definition family status to filter the ListTaskDefinitionFamilies results with. By
 * default, both ACTIVE and INACTIVE task definition families are listed. If this parameter is set
 * to ACTIVE, only task definition families that have an ACTIVE task definition revision are
 * returned. If this parameter is set to INACTIVE, only task definition families that do not have
 * any ACTIVE task definition revisions are returned. If you paginate the resulting output, be sure
 * to keep the status value constant in each subsequent request.
 */
export const StatusListTaskDefinitionFamiliesRequest = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  All: "ALL",
} as const;
export type StatusListTaskDefinitionFamiliesRequest =
  | (typeof StatusListTaskDefinitionFamiliesRequest)[keyof typeof StatusListTaskDefinitionFamiliesRequest]
  | (string & {});

export const statusListTaskDefinitionFamiliesRequestSchema: EnumSchema<StatusListTaskDefinitionFamiliesRequest> =
  s.enumOf<StatusListTaskDefinitionFamiliesRequest>(StatusListTaskDefinitionFamiliesRequest);
