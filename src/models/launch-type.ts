import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The infrastructure that you run your service on. For more information, see Amazon ECS launch
 * types in the Amazon Elastic Container Service Developer Guide. If you want to use Amazon ECS
 * Managed Instances, you must use the capacityProviderStrategy request parameter and omit the
 * launchType request parameter. The FARGATE launch type runs your tasks on Fargate On-Demand
 * infrastructure. Fargate Spot infrastructure is available for use but a capacity provider strategy
 * must be used. For more information, see Fargate capacity providers in the Amazon ECS Developer
 * Guide. The EC2 launch type runs your t
 */
export const LaunchType = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type LaunchType = (typeof LaunchType)[keyof typeof LaunchType] | (string & {});

export const launchTypeSchema: EnumSchema<LaunchType> = s.enumOf<LaunchType>(LaunchType);
