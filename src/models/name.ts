import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource name to disable the account setting for. If serviceLongArnFormat is specified, the
 * ARN for your Amazon ECS services is affected. If taskLongArnFormat is specified, the ARN and
 * resource ID for your Amazon ECS tasks is affected. If containerInstanceLongArnFormat is
 * specified, the ARN and resource ID for your Amazon ECS container instances is affected. If
 * awsvpcTrunking is specified, the ENI limit for your Amazon ECS container instances is affected.
 */
export const Name = {
  ServiceLongArnFormat: "serviceLongArnFormat",
  TaskLongArnFormat: "taskLongArnFormat",
  ContainerInstanceLongArnFormat: "containerInstanceLongArnFormat",
  AwsvpcTrunking: "awsvpcTrunking",
  ContainerInsights: "containerInsights",
  FargateFipsMode: "fargateFIPSMode",
  TagResourceAuthorization: "tagResourceAuthorization",
  FargateTaskRetirementWaitPeriod: "fargateTaskRetirementWaitPeriod",
  GuardDutyActivate: "guardDutyActivate",
  DefaultLogDriverMode: "defaultLogDriverMode",
  FargateEventWindows: "fargateEventWindows",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
