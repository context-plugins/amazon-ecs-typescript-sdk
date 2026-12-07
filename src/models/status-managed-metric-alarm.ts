import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the CloudWatch metric alarm. */
export const StatusManagedMetricAlarm = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type StatusManagedMetricAlarm =
  | (typeof StatusManagedMetricAlarm)[keyof typeof StatusManagedMetricAlarm]
  | (string & {});

export const statusManagedMetricAlarmSchema: EnumSchema<StatusManagedMetricAlarm> =
  s.enumOf<StatusManagedMetricAlarm>(StatusManagedMetricAlarm);
