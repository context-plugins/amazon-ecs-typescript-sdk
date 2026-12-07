import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The task desired status to use when filtering the ListTasks results. Specifying a desiredStatus
 * of STOPPED limits the results to tasks that Amazon ECS has set the desired status to STOPPED.
 * This can be useful for debugging tasks that aren't starting properly or have died or finished.
 * The default status filter is RUNNING, which shows tasks that Amazon ECS has set the desired
 * status to RUNNING. Although you can filter results based on a desired status of PENDING, this
 * doesn't return any results. Amazon ECS never sets the desired status of a task to that value
 * (only a task's lastStatus may have a
 */
export const DesiredStatus = {
  Running: "RUNNING",
  Pending: "PENDING",
  Stopped: "STOPPED",
} as const;
export type DesiredStatus = (typeof DesiredStatus)[keyof typeof DesiredStatus] | (string & {});

export const desiredStatusSchema: EnumSchema<DesiredStatus> = s.enumOf<DesiredStatus>(DesiredStatus);
