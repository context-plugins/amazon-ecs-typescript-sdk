import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartTask = {
  AmazonEc2ContainerServiceV20141113StartTask: "AmazonEC2ContainerServiceV20141113.StartTask",
} as const;
export type XAmzTargetStartTask =
  | (typeof XAmzTargetStartTask)[keyof typeof XAmzTargetStartTask]
  | (string & {});

export const xAmzTargetStartTaskSchema: EnumSchema<XAmzTargetStartTask> =
  s.enumOf<XAmzTargetStartTask>(XAmzTargetStartTask);
