import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAttributes = {
  AmazonEc2ContainerServiceV20141113PutAttributes: "AmazonEC2ContainerServiceV20141113.PutAttributes",
} as const;
export type XAmzTargetPutAttributes =
  | (typeof XAmzTargetPutAttributes)[keyof typeof XAmzTargetPutAttributes]
  | (string & {});

export const xAmzTargetPutAttributesSchema: EnumSchema<XAmzTargetPutAttributes> =
  s.enumOf<XAmzTargetPutAttributes>(XAmzTargetPutAttributes);
