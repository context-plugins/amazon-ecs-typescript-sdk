import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The deployment strategy for the service. Choose from these valid values: ROLLING - When you
 * create a service which uses the rolling update (ROLLING) deployment strategy, the Amazon ECS
 * service scheduler replaces the currently running tasks with new tasks. The number of tasks that
 * Amazon ECS adds or removes from the service during a rolling update is controlled by the service
 * deployment configuration. BLUE_GREEN - A blue/green deployment strategy (BLUE_GREEN) is a release
 * methodology that reduces downtime and risk by running two identical production environments
 * called blue and green. With Amaz
 */
export const Strategy = {
  Rolling: "ROLLING",
  BlueGreen: "BLUE_GREEN",
  Linear: "LINEAR",
  Canary: "CANARY",
} as const;
export type Strategy = (typeof Strategy)[keyof typeof Strategy] | (string & {});

export const strategySchema: EnumSchema<Strategy> = s.enumOf<Strategy>(Strategy);
