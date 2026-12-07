import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the alarms check. Amazon ECS is not using alarms for service deployment failures
 * when the status is DISABLED.
 */
export const StatusServiceDeploymentAlarms = {
  Triggered: "TRIGGERED",
  Monitoring: "MONITORING",
  MonitoringComplete: "MONITORING_COMPLETE",
  Disabled: "DISABLED",
} as const;
export type StatusServiceDeploymentAlarms =
  | (typeof StatusServiceDeploymentAlarms)[keyof typeof StatusServiceDeploymentAlarms]
  | (string & {});

export const statusServiceDeploymentAlarmsSchema: EnumSchema<StatusServiceDeploymentAlarms> =
  s.enumOf<StatusServiceDeploymentAlarms>(StatusServiceDeploymentAlarms);
