import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The launch type that new tasks in the task set uses. For more information, see Amazon ECS launch
 * types in the Amazon Elastic Container Service Developer Guide. If a launchType is specified, the
 * capacityProviderStrategy parameter must be omitted.
 */
export const LaunchTypeAmazonEc2ContainerServiceTaskSetApi = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type LaunchTypeAmazonEc2ContainerServiceTaskSetApi =
  | (typeof LaunchTypeAmazonEc2ContainerServiceTaskSetApi)[keyof typeof LaunchTypeAmazonEc2ContainerServiceTaskSetApi]
  | (string & {});

export const launchTypeAmazonEc2ContainerServiceTaskSetApiSchema: EnumSchema<LaunchTypeAmazonEc2ContainerServiceTaskSetApi> =
  s.enumOf<LaunchTypeAmazonEc2ContainerServiceTaskSetApi>(LaunchTypeAmazonEc2ContainerServiceTaskSetApi);
