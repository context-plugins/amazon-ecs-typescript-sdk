import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceAttributeApi = {
  AmazonEc2ContainerServiceV20141113ListAttributes: "AmazonEC2ContainerServiceV20141113.ListAttributes",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceAttributeApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceAttributeApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceAttributeApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceAttributeApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceAttributeApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceAttributeApi>(XAmzTargetAmazonEc2ContainerServiceAttributeApi);
