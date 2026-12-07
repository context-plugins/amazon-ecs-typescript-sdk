import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  daemonAlarmConfigurationSchema,
  type DaemonAlarmConfiguration,
} from "./daemon-alarm-configuration.js";

export type DaemonDeploymentConfiguration = {
  /**
   * The percentage of container instances to drain simultaneously during a daemon deployment. Valid
   * values are between 0.0 and 100.0.
   */
  drainPercent?: number;
  alarms?: DaemonAlarmConfiguration;
  /**
   * The amount of time (in minutes) to wait after a successful deployment step before proceeding.
   * This allows time to monitor for issues before continuing. The default value is 0.
   */
  bakeTimeInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonDeploymentConfigurationSchema: Schema<DaemonDeploymentConfiguration> =
  s.object<DaemonDeploymentConfiguration>(
    {
      drainPercent: s.optional(s.float64()),
      alarms: s.optional(s.lazy(() => daemonAlarmConfigurationSchema)),
      bakeTimeInMinutes: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
