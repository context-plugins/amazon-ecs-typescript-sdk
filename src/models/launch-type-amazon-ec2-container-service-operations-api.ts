import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The launch type the service revision uses. */
export const LaunchTypeAmazonEc2ContainerServiceOperationsApi = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type LaunchTypeAmazonEc2ContainerServiceOperationsApi =
  | (typeof LaunchTypeAmazonEc2ContainerServiceOperationsApi)[keyof typeof LaunchTypeAmazonEc2ContainerServiceOperationsApi]
  | (string & {});

export const launchTypeAmazonEc2ContainerServiceOperationsApiSchema: EnumSchema<LaunchTypeAmazonEc2ContainerServiceOperationsApi> =
  s.enumOf<LaunchTypeAmazonEc2ContainerServiceOperationsApi>(
    LaunchTypeAmazonEc2ContainerServiceOperationsApi,
  );
