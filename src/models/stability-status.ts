import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The stability status. This indicates whether the task set has reached a steady state. If the
 * following conditions are met, the task set are in STEADY_STATE: The task runningCount is equal to
 * the computedDesiredCount. The pendingCount is 0. There are no tasks that are running on container
 * instances in the DRAINING status. All tasks are reporting a healthy status from the load
 * balancers, service discovery, and container health checks. If any of those conditions aren't met,
 * the stability status returns STABILIZING.
 */
export const StabilityStatus = {
  SteadyState: "STEADY_STATE",
  Stabilizing: "STABILIZING",
} as const;
export type StabilityStatus = (typeof StabilityStatus)[keyof typeof StabilityStatus] | (string & {});

export const stabilityStatusSchema: EnumSchema<StabilityStatus> = s.enumOf<StabilityStatus>(StabilityStatus);
