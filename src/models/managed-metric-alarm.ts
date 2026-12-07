import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusManagedMetricAlarmSchema,
  type StatusManagedMetricAlarm,
} from "./status-managed-metric-alarm.js";

export type ManagedMetricAlarm = {
  /** The Amazon Resource Name (ARN) of the CloudWatch metric alarm. */
  arn?: string;
  /** The status of the CloudWatch metric alarm. */
  status: StatusManagedMetricAlarm;
  /** Information about why the CloudWatch metric alarm is in the current status. */
  statusReason?: string;
  /** The Unix timestamp for when the CloudWatch metric alarm was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedMetricAlarmSchema: Schema<ManagedMetricAlarm> = s.object<ManagedMetricAlarm>(
  {
    arn: s.optional(s.string()),
    status: statusManagedMetricAlarmSchema,
    statusReason: s.optional(s.string()),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
