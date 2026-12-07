import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scheduling strategy to use for the service. For more information, see Services. There are two
 * service scheduler strategies available: REPLICA-The replica scheduling strategy places and
 * maintains the desired number of tasks across your cluster. By default, the service scheduler
 * spreads tasks across Availability Zones. You can use task placement strategies and constraints to
 * customize task placement decisions. This scheduler strategy is required if the service uses the
 * CODE_DEPLOY or EXTERNAL deployment controller types. DAEMON-The daemon scheduling strategy
 * deploys exactly one task on each
 */
export const SchedulingStrategy = {
  Replica: "REPLICA",
  Daemon: "DAEMON",
} as const;
export type SchedulingStrategy = (typeof SchedulingStrategy)[keyof typeof SchedulingStrategy] | (string & {});

export const schedulingStrategySchema: EnumSchema<SchedulingStrategy> =
  s.enumOf<SchedulingStrategy>(SchedulingStrategy);
