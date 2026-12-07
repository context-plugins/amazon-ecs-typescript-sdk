import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The launch type to use when filtering the ListTasks results. */
export const LaunchTypeListTasksRequest = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type LaunchTypeListTasksRequest =
  | (typeof LaunchTypeListTasksRequest)[keyof typeof LaunchTypeListTasksRequest]
  | (string & {});

export const launchTypeListTasksRequestSchema: EnumSchema<LaunchTypeListTasksRequest> =
  s.enumOf<LaunchTypeListTasksRequest>(LaunchTypeListTasksRequest);
