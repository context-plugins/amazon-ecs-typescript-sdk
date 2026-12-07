import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the alarms check. Amazon ECS is not using alarms for daemon deployment failures
 * when the status is DISABLED.
 */
export const StatusDaemonDeploymentAlarms = {
  Triggered: "TRIGGERED",
  Monitoring: "MONITORING",
  MonitoringComplete: "MONITORING_COMPLETE",
  Disabled: "DISABLED",
} as const;
export type StatusDaemonDeploymentAlarms =
  | (typeof StatusDaemonDeploymentAlarms)[keyof typeof StatusDaemonDeploymentAlarms]
  | (string & {});

export const statusDaemonDeploymentAlarmsSchema: EnumSchema<StatusDaemonDeploymentAlarms> =
  s.enumOf<StatusDaemonDeploymentAlarms>(StatusDaemonDeploymentAlarms);
