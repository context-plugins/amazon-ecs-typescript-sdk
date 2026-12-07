import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateServicePrimaryTaskSet = {
  AmazonEc2ContainerServiceV20141113UpdateServicePrimaryTaskSet:
    "AmazonEC2ContainerServiceV20141113.UpdateServicePrimaryTaskSet",
} as const;
export type XAmzTargetUpdateServicePrimaryTaskSet =
  | (typeof XAmzTargetUpdateServicePrimaryTaskSet)[keyof typeof XAmzTargetUpdateServicePrimaryTaskSet]
  | (string & {});

export const xAmzTargetUpdateServicePrimaryTaskSetSchema: EnumSchema<XAmzTargetUpdateServicePrimaryTaskSet> =
  s.enumOf<XAmzTargetUpdateServicePrimaryTaskSet>(XAmzTargetUpdateServicePrimaryTaskSet);
