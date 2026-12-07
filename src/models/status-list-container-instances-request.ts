import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters the container instances by status. For example, if you specify the DRAINING status, the
 * results include only container instances that have been set to DRAINING using
 * UpdateContainerInstancesState. If you don't specify this parameter, the The default is to include
 * container instances set to all states other than INACTIVE.
 */
export const StatusListContainerInstancesRequest = {
  Active: "ACTIVE",
  Draining: "DRAINING",
  Registering: "REGISTERING",
  Deregistering: "DEREGISTERING",
  RegistrationFailed: "REGISTRATION_FAILED",
} as const;
export type StatusListContainerInstancesRequest =
  | (typeof StatusListContainerInstancesRequest)[keyof typeof StatusListContainerInstancesRequest]
  | (string & {});

export const statusListContainerInstancesRequestSchema: EnumSchema<StatusListContainerInstancesRequest> =
  s.enumOf<StatusListContainerInstancesRequest>(StatusListContainerInstancesRequest);
