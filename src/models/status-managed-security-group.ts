import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the security group. */
export const StatusManagedSecurityGroup = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type StatusManagedSecurityGroup =
  | (typeof StatusManagedSecurityGroup)[keyof typeof StatusManagedSecurityGroup]
  | (string & {});

export const statusManagedSecurityGroupSchema: EnumSchema<StatusManagedSecurityGroup> =
  s.enumOf<StatusManagedSecurityGroup>(StatusManagedSecurityGroup);
