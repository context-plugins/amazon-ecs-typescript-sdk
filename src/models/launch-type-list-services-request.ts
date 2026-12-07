import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The launch type to use when filtering the ListServices results. */
export const LaunchTypeListServicesRequest = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type LaunchTypeListServicesRequest =
  | (typeof LaunchTypeListServicesRequest)[keyof typeof LaunchTypeListServicesRequest]
  | (string & {});

export const launchTypeListServicesRequestSchema: EnumSchema<LaunchTypeListServicesRequest> =
  s.enumOf<LaunchTypeListServicesRequest>(LaunchTypeListServicesRequest);
