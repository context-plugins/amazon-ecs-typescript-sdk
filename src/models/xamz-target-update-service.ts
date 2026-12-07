import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateService = {
  AmazonEc2ContainerServiceV20141113UpdateService: "AmazonEC2ContainerServiceV20141113.UpdateService",
} as const;
export type XAmzTargetUpdateService =
  | (typeof XAmzTargetUpdateService)[keyof typeof XAmzTargetUpdateService]
  | (string & {});

export const xAmzTargetUpdateServiceSchema: EnumSchema<XAmzTargetUpdateService> =
  s.enumOf<XAmzTargetUpdateService>(XAmzTargetUpdateService);
