import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scheduling strategy to use for the service. For more information, see Services. There are two
 * service scheduler strategies available. REPLICA-The replica scheduling strategy places and
 * maintains the desired number of tasks across your cluster. By default, the service scheduler
 * spreads tasks across Availability Zones. You can use task placement strategies and constraints to
 * customize task placement decisions. DAEMON-The daemon scheduling strategy deploys exactly one
 * task on each active container instance. This task meets all of the task placement constraints
 * that you specify in your cluster
 */
export const SchedulingStrategyService = {
  Replica: "REPLICA",
  Daemon: "DAEMON",
} as const;
export type SchedulingStrategyService =
  | (typeof SchedulingStrategyService)[keyof typeof SchedulingStrategyService]
  | (string & {});

export const schedulingStrategyServiceSchema: EnumSchema<SchedulingStrategyService> =
  s.enumOf<SchedulingStrategyService>(SchedulingStrategyService);
