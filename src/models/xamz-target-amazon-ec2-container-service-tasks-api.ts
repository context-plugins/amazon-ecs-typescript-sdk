import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceTasksApi = {
  AmazonEc2ContainerServiceV20141113ListTasks: "AmazonEC2ContainerServiceV20141113.ListTasks",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceTasksApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceTasksApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceTasksApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceTasksApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceTasksApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceTasksApi>(XAmzTargetAmazonEc2ContainerServiceTasksApi);
