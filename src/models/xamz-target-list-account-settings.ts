import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAccountSettings = {
  AmazonEc2ContainerServiceV20141113ListAccountSettings:
    "AmazonEC2ContainerServiceV20141113.ListAccountSettings",
} as const;
export type XAmzTargetListAccountSettings =
  | (typeof XAmzTargetListAccountSettings)[keyof typeof XAmzTargetListAccountSettings]
  | (string & {});

export const xAmzTargetListAccountSettingsSchema: EnumSchema<XAmzTargetListAccountSettings> =
  s.enumOf<XAmzTargetListAccountSettings>(XAmzTargetListAccountSettings);
