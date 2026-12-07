import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAccountSettingDefault = {
  AmazonEc2ContainerServiceV20141113PutAccountSettingDefault:
    "AmazonEC2ContainerServiceV20141113.PutAccountSettingDefault",
} as const;
export type XAmzTargetPutAccountSettingDefault =
  | (typeof XAmzTargetPutAccountSettingDefault)[keyof typeof XAmzTargetPutAccountSettingDefault]
  | (string & {});

export const xAmzTargetPutAccountSettingDefaultSchema: EnumSchema<XAmzTargetPutAccountSettingDefault> =
  s.enumOf<XAmzTargetPutAccountSettingDefault>(XAmzTargetPutAccountSettingDefault);
