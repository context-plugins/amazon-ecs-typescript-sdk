import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerRestartPolicy = {
  /** Specifies whether a restart policy is enabled for the container. */
  enabled: boolean;
  /**
   * A list of exit codes that Amazon ECS will ignore and not attempt a restart on. You can specify
   * a maximum of 50 container exit codes. By default, Amazon ECS does not ignore any exit codes.
   */
  ignoredExitCodes?: number[];
  /**
   * A period of time (in seconds) that the container must run for before a restart can be
   * attempted. A container can be restarted only once every restartAttemptPeriod seconds. If a
   * container isn't able to run for this time period and exits early, it will not be restarted. You
   * can set a minimum restartAttemptPeriod of 60 seconds and a maximum restartAttemptPeriod of 1800
   * seconds. By default, a container must run for 300 seconds before it can be restarted.
   */
  restartAttemptPeriod?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerRestartPolicySchema: Schema<ContainerRestartPolicy> = s.object<ContainerRestartPolicy>(
  {
    enabled: s.boolean(),
    ignoredExitCodes: s.optional(s.array(s.int())),
    restartAttemptPeriod: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
