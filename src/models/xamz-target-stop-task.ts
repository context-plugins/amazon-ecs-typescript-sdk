import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopTask = {
  AmazonEc2ContainerServiceV20141113StopTask: "AmazonEC2ContainerServiceV20141113.StopTask",
} as const;
export type XAmzTargetStopTask = (typeof XAmzTargetStopTask)[keyof typeof XAmzTargetStopTask] | (string & {});

export const xAmzTargetStopTaskSchema: EnumSchema<XAmzTargetStopTask> =
  s.enumOf<XAmzTargetStopTask>(XAmzTargetStopTask);
