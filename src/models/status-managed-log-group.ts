import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Cloudwatch LogGroup. */
export const StatusManagedLogGroup = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type StatusManagedLogGroup =
  | (typeof StatusManagedLogGroup)[keyof typeof StatusManagedLogGroup]
  | (string & {});

export const statusManagedLogGroupSchema: EnumSchema<StatusManagedLogGroup> =
  s.enumOf<StatusManagedLogGroup>(StatusManagedLogGroup);
