import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { settingSchema, type Setting } from "./setting.js";

export type DeleteAccountSettingResponse = {
  setting?: Setting;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAccountSettingResponseSchema: Schema<DeleteAccountSettingResponse> =
  s.object<DeleteAccountSettingResponse>(
    {
      setting: s.optional(s.lazy(() => settingSchema)),
    },
    { additionalProperties: s.json() },
  );
