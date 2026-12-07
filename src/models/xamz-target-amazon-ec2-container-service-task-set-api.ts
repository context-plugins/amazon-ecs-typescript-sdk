import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceTaskSetApi = {
  AmazonEc2ContainerServiceV20141113CreateTaskSet: "AmazonEC2ContainerServiceV20141113.CreateTaskSet",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceTaskSetApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceTaskSetApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceTaskSetApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceTaskSetApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceTaskSetApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceTaskSetApi>(XAmzTargetAmazonEc2ContainerServiceTaskSetApi);
