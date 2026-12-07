import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAttributes = {
  AmazonEc2ContainerServiceV20141113DeleteAttributes: "AmazonEC2ContainerServiceV20141113.DeleteAttributes",
} as const;
export type XAmzTargetDeleteAttributes =
  | (typeof XAmzTargetDeleteAttributes)[keyof typeof XAmzTargetDeleteAttributes]
  | (string & {});

export const xAmzTargetDeleteAttributesSchema: EnumSchema<XAmzTargetDeleteAttributes> =
  s.enumOf<XAmzTargetDeleteAttributes>(XAmzTargetDeleteAttributes);
