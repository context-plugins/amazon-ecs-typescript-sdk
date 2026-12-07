import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusServiceDeploymentAlarmsSchema,
  type StatusServiceDeploymentAlarms,
} from "./status-service-deployment-alarms.js";

export type ServiceDeploymentAlarms = {
  /**
   * The status of the alarms check. Amazon ECS is not using alarms for service deployment failures
   * when the status is DISABLED.
   */
  status?: StatusServiceDeploymentAlarms;
  /**
   * The name of the CloudWatch alarms that determine when a service deployment failed. A ","
   * separates the alarms.
   */
  alarmNames?: string[];
  /**
   * One or more CloudWatch alarm names that have been triggered during the service deployment. A
   * "," separates the alarm names.
   */
  triggeredAlarmNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceDeploymentAlarmsSchema: Schema<ServiceDeploymentAlarms> =
  s.object<ServiceDeploymentAlarms>(
    {
      status: s.optional(s.lazy(() => statusServiceDeploymentAlarmsSchema)),
      alarmNames: s.optional(s.array(s.string())),
      triggeredAlarmNames: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
