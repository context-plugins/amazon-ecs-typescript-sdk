import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeploymentAlarms = {
  /** One or more CloudWatch alarm names. Use a "," to separate the alarms. */
  alarmNames: string[];
  /**
   * Determines whether to configure Amazon ECS to roll back the service if a service deployment
   * fails. If rollback is used, when a service deployment fails, the service is rolled back to the
   * last deployment that completed successfully.
   */
  rollback: boolean;
  /** Determines whether to use the CloudWatch alarm option in the service deployment process. */
  enable: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentAlarmsSchema: Schema<DeploymentAlarms> = s.object<DeploymentAlarms>(
  {
    alarmNames: s.array(s.string()),
    rollback: s.boolean(),
    enable: s.boolean(),
  },
  { additionalProperties: s.json() },
);
