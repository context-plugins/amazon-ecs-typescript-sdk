import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTaskProtection = {
  AmazonEc2ContainerServiceV20141113UpdateTaskProtection:
    "AmazonEC2ContainerServiceV20141113.UpdateTaskProtection",
} as const;
export type XAmzTargetUpdateTaskProtection =
  | (typeof XAmzTargetUpdateTaskProtection)[keyof typeof XAmzTargetUpdateTaskProtection]
  | (string & {});

export const xAmzTargetUpdateTaskProtectionSchema: EnumSchema<XAmzTargetUpdateTaskProtection> =
  s.enumOf<XAmzTargetUpdateTaskProtection>(XAmzTargetUpdateTaskProtection);
