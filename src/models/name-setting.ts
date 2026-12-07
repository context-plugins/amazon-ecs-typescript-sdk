import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon ECS resource name. */
export const NameSetting = {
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
export type NameSetting = (typeof NameSetting)[keyof typeof NameSetting] | (string & {});

export const nameSettingSchema: EnumSchema<NameSetting> = s.enumOf<NameSetting>(NameSetting);
