import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The launch type the tasks in the service are using. For more information, see Amazon ECS Launch
 * Types in the Amazon Elastic Container Service Developer Guide.
 */
export const LaunchTypeDeployment = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type LaunchTypeDeployment =
  | (typeof LaunchTypeDeployment)[keyof typeof LaunchTypeDeployment]
  | (string & {});

export const launchTypeDeploymentSchema: EnumSchema<LaunchTypeDeployment> =
  s.enumOf<LaunchTypeDeployment>(LaunchTypeDeployment);
