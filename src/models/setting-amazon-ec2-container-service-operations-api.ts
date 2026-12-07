import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSettingSchema, type NameSetting } from "./name-setting.js";
import { typeSettingSchema, type TypeSetting } from "./type-setting.js";

export type SettingAmazonEc2ContainerServiceOperationsApi = {
  /** The Amazon ECS resource name. */
  name?: NameSetting;
  /** Determines whether the account setting is on or off for the specified resource. */
  value?: string;
  /**
   * The ARN of the principal. It can be a user, role, or the root user. If this field is omitted,
   * the authenticated user is assumed.
   */
  principalArn?: string;
  /**
   * Indicates whether Amazon Web Services manages the account setting, or if the user manages it.
   * aws_managed account settings are read-only, as Amazon Web Services manages such on the
   * customer's behalf. Currently, the guardDutyActivate account setting is the only one Amazon Web
   * Services manages.
   */
  type?: TypeSetting;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const settingAmazonEc2ContainerServiceOperationsApiSchema: Schema<SettingAmazonEc2ContainerServiceOperationsApi> =
  s.object<SettingAmazonEc2ContainerServiceOperationsApi>(
    {
      name: s.optional(s.lazy(() => nameSettingSchema)),
      value: s.optional(s.string()),
      principalArn: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeSettingSchema)),
    },
    { additionalProperties: s.json() },
  );
