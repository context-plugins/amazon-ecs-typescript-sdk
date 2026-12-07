import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the account setting you want to list the settings for. */
export const NameListAccountSettingsRequest = {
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
export type NameListAccountSettingsRequest =
  | (typeof NameListAccountSettingsRequest)[keyof typeof NameListAccountSettingsRequest]
  | (string & {});

export const nameListAccountSettingsRequestSchema: EnumSchema<NameListAccountSettingsRequest> =
  s.enumOf<NameListAccountSettingsRequest>(NameListAccountSettingsRequest);
