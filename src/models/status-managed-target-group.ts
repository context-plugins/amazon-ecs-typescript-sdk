import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the target group. */
export const StatusManagedTargetGroup = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type StatusManagedTargetGroup =
  | (typeof StatusManagedTargetGroup)[keyof typeof StatusManagedTargetGroup]
  | (string & {});

export const statusManagedTargetGroupSchema: EnumSchema<StatusManagedTargetGroup> =
  s.enumOf<StatusManagedTargetGroup>(StatusManagedTargetGroup);
