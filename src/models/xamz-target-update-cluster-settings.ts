import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateClusterSettings = {
  AmazonEc2ContainerServiceV20141113UpdateClusterSettings:
    "AmazonEC2ContainerServiceV20141113.UpdateClusterSettings",
} as const;
export type XAmzTargetUpdateClusterSettings =
  | (typeof XAmzTargetUpdateClusterSettings)[keyof typeof XAmzTargetUpdateClusterSettings]
  | (string & {});

export const xAmzTargetUpdateClusterSettingsSchema: EnumSchema<XAmzTargetUpdateClusterSettings> =
  s.enumOf<XAmzTargetUpdateClusterSettings>(XAmzTargetUpdateClusterSettings);
