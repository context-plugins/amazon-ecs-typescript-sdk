import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRunTask = {
  AmazonEc2ContainerServiceV20141113RunTask: "AmazonEC2ContainerServiceV20141113.RunTask",
} as const;
export type XAmzTargetRunTask = (typeof XAmzTargetRunTask)[keyof typeof XAmzTargetRunTask] | (string & {});

export const xAmzTargetRunTaskSchema: EnumSchema<XAmzTargetRunTask> =
  s.enumOf<XAmzTargetRunTask>(XAmzTargetRunTask);
