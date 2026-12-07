import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The infrastructure where your task runs on. For more information, see Amazon ECS launch types in
 * the Amazon Elastic Container Service Developer Guide.
 */
export const LaunchTypeAmazonEc2ContainerServiceTasksApi = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type LaunchTypeAmazonEc2ContainerServiceTasksApi =
  | (typeof LaunchTypeAmazonEc2ContainerServiceTasksApi)[keyof typeof LaunchTypeAmazonEc2ContainerServiceTasksApi]
  | (string & {});

export const launchTypeAmazonEc2ContainerServiceTasksApiSchema: EnumSchema<LaunchTypeAmazonEc2ContainerServiceTasksApi> =
  s.enumOf<LaunchTypeAmazonEc2ContainerServiceTasksApi>(LaunchTypeAmazonEc2ContainerServiceTasksApi);
