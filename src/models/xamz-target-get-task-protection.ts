import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTaskProtection = {
  AmazonEc2ContainerServiceV20141113GetTaskProtection: "AmazonEC2ContainerServiceV20141113.GetTaskProtection",
} as const;
export type XAmzTargetGetTaskProtection =
  | (typeof XAmzTargetGetTaskProtection)[keyof typeof XAmzTargetGetTaskProtection]
  | (string & {});

export const xAmzTargetGetTaskProtectionSchema: EnumSchema<XAmzTargetGetTaskProtection> =
  s.enumOf<XAmzTargetGetTaskProtection>(XAmzTargetGetTaskProtection);
