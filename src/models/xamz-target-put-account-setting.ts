import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAccountSetting = {
  AmazonEc2ContainerServiceV20141113PutAccountSetting: "AmazonEC2ContainerServiceV20141113.PutAccountSetting",
} as const;
export type XAmzTargetPutAccountSetting =
  | (typeof XAmzTargetPutAccountSetting)[keyof typeof XAmzTargetPutAccountSetting]
  | (string & {});

export const xAmzTargetPutAccountSettingSchema: EnumSchema<XAmzTargetPutAccountSetting> =
  s.enumOf<XAmzTargetPutAccountSetting>(XAmzTargetPutAccountSetting);
