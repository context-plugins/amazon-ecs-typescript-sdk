import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The launch type the tasks in the task set are using. For more information, see Amazon ECS launch
 * types in the Amazon Elastic Container Service Developer Guide.
 */
export const LaunchTypeTaskSet = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type LaunchTypeTaskSet = (typeof LaunchTypeTaskSet)[keyof typeof LaunchTypeTaskSet] | (string & {});

export const launchTypeTaskSetSchema: EnumSchema<LaunchTypeTaskSet> =
  s.enumOf<LaunchTypeTaskSet>(LaunchTypeTaskSet);
