import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether Amazon Web Services manages the account setting, or if the user manages it.
 * aws_managed account settings are read-only, as Amazon Web Services manages such on the customer's
 * behalf. Currently, the guardDutyActivate account setting is the only one Amazon Web Services
 * manages.
 */
export const TypeSetting = {
  User: "user",
  AwsManaged: "aws_managed",
} as const;
export type TypeSetting = (typeof TypeSetting)[keyof typeof TypeSetting] | (string & {});

export const typeSettingSchema: EnumSchema<TypeSetting> = s.enumOf<TypeSetting>(TypeSetting);
