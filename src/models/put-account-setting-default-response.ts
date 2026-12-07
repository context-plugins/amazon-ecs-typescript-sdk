import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  settingAmazonEc2ContainerServiceOperationsApiSchema,
  type SettingAmazonEc2ContainerServiceOperationsApi,
} from "./setting-amazon-ec2-container-service-operations-api.js";

export type PutAccountSettingDefaultResponse = {
  setting?: SettingAmazonEc2ContainerServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAccountSettingDefaultResponseSchema: Schema<PutAccountSettingDefaultResponse> =
  s.object<PutAccountSettingDefaultResponse>(
    {
      setting: s.optional(s.lazy(() => settingAmazonEc2ContainerServiceOperationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
