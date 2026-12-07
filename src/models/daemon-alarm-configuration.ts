import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DaemonAlarmConfiguration = {
  /** The CloudWatch alarm names to monitor during a daemon deployment. */
  alarmNames?: string[];
  /**
   * Determines whether to use the CloudWatch alarm option in the daemon deployment process. The
   * default value is false.
   */
  enable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonAlarmConfigurationSchema: Schema<DaemonAlarmConfiguration> =
  s.object<DaemonAlarmConfiguration>(
    {
      alarmNames: s.optional(s.array(s.string())),
      enable: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
