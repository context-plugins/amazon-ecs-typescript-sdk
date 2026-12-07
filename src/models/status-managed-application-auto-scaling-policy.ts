import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of Application Auto Scaling policy creation. */
export const StatusManagedApplicationAutoScalingPolicy = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type StatusManagedApplicationAutoScalingPolicy =
  | (typeof StatusManagedApplicationAutoScalingPolicy)[keyof typeof StatusManagedApplicationAutoScalingPolicy]
  | (string & {});

export const statusManagedApplicationAutoScalingPolicySchema: EnumSchema<StatusManagedApplicationAutoScalingPolicy> =
  s.enumOf<StatusManagedApplicationAutoScalingPolicy>(StatusManagedApplicationAutoScalingPolicy);
