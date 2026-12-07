import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scheduling strategy to use when filtering the ListServices results. */
export const SchedulingStrategyListServicesRequest = {
  Replica: "REPLICA",
  Daemon: "DAEMON",
} as const;
export type SchedulingStrategyListServicesRequest =
  | (typeof SchedulingStrategyListServicesRequest)[keyof typeof SchedulingStrategyListServicesRequest]
  | (string & {});

export const schedulingStrategyListServicesRequestSchema: EnumSchema<SchedulingStrategyListServicesRequest> =
  s.enumOf<SchedulingStrategyListServicesRequest>(SchedulingStrategyListServicesRequest);
