import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The launch type the service is using. When using the DescribeServices API, this field is omitted
 * if the service was created using a capacity provider strategy.
 */
export const LaunchTypeService = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type LaunchTypeService = (typeof LaunchTypeService)[keyof typeof LaunchTypeService] | (string & {});

export const launchTypeServiceSchema: EnumSchema<LaunchTypeService> =
  s.enumOf<LaunchTypeService>(LaunchTypeService);
