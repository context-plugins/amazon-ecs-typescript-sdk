import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTagsForResource = {
  AmazonEc2ContainerServiceV20141113ListTagsForResource:
    "AmazonEC2ContainerServiceV20141113.ListTagsForResource",
} as const;
export type XAmzTargetListTagsForResource =
  | (typeof XAmzTargetListTagsForResource)[keyof typeof XAmzTargetListTagsForResource]
  | (string & {});

export const xAmzTargetListTagsForResourceSchema: EnumSchema<XAmzTargetListTagsForResource> =
  s.enumOf<XAmzTargetListTagsForResource>(XAmzTargetListTagsForResource);
