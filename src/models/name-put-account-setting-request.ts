import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Amazon ECS account setting name to modify. The following are the valid values for the account
 * setting name. serviceLongArnFormat - When modified, the Amazon Resource Name (ARN) and resource
 * ID format of the resource type for a specified user, role, or the root user for an account is
 * affected. The opt-in and opt-out account setting must be set for each Amazon ECS resource
 * separately. The ARN and resource ID format of a resource is defined by the opt-in status of the
 * user or role that created the resource. You must turn on this setting to use Amazon ECS features
 * such as resource tagging. tas
 */
export const NamePutAccountSettingRequest = {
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
export type NamePutAccountSettingRequest =
  | (typeof NamePutAccountSettingRequest)[keyof typeof NamePutAccountSettingRequest]
  | (string & {});

export const namePutAccountSettingRequestSchema: EnumSchema<NamePutAccountSettingRequest> =
  s.enumOf<NamePutAccountSettingRequest>(NamePutAccountSettingRequest);
