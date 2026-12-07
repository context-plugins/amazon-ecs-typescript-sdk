import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTasks = {
  AmazonEc2ContainerServiceV20141113DescribeTasks: "AmazonEC2ContainerServiceV20141113.DescribeTasks",
} as const;
export type XAmzTargetDescribeTasks =
  | (typeof XAmzTargetDescribeTasks)[keyof typeof XAmzTargetDescribeTasks]
  | (string & {});

export const xAmzTargetDescribeTasksSchema: EnumSchema<XAmzTargetDescribeTasks> =
  s.enumOf<XAmzTargetDescribeTasks>(XAmzTargetDescribeTasks);
