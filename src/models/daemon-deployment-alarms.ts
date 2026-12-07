import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDaemonDeploymentAlarmsSchema,
  type StatusDaemonDeploymentAlarms,
} from "./status-daemon-deployment-alarms.js";

export type DaemonDeploymentAlarms = {
  /**
   * The status of the alarms check. Amazon ECS is not using alarms for daemon deployment failures
   * when the status is DISABLED.
   */
  status?: StatusDaemonDeploymentAlarms;
  /** The name of the CloudWatch alarms that determine when a daemon deployment failed. */
  alarmNames?: string[];
  /** One or more CloudWatch alarm names that have been triggered during the daemon deployment. */
  triggeredAlarmNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonDeploymentAlarmsSchema: Schema<DaemonDeploymentAlarms> = s.object<DaemonDeploymentAlarms>(
  {
    status: s.optional(s.lazy(() => statusDaemonDeploymentAlarmsSchema)),
    alarmNames: s.optional(s.array(s.string())),
    triggeredAlarmNames: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
