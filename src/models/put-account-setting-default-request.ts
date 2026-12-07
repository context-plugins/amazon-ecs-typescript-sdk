import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  namePutAccountSettingDefaultRequestSchema,
  type NamePutAccountSettingDefaultRequest,
} from "./name-put-account-setting-default-request.js";

export type PutAccountSettingDefaultRequest = {
  /**
   * The resource name for which to modify the account setting. The following are the valid values
   * for the account setting name. serviceLongArnFormat - When modified, the Amazon Resource Name
   * (ARN) and resource ID format of the resource type for a specified user, role, or the root user
   * for an account is affected. The opt-in and opt-out account setting must be set for each Amazon
   * ECS resource separately. The ARN and resource ID format of a resource is defined by the opt-in
   * status of the user or role that created the resource. You must turn on this setting to use
   * Amazon ECS features such as resource
   */
  name: NamePutAccountSettingDefaultRequest;
  /**
   * The account setting value for the specified principal ARN. Accepted values are enabled,
   * disabled, on, enhanced, and off. When you specify fargateTaskRetirementWaitPeriod for the name,
   * the following are the valid values: 0 - Amazon Web Services sends the notification, and
   * immediately retires the affected tasks. 7 - Amazon Web Services sends the notification, and
   * waits 7 calendar days to retire the tasks. 14 - Amazon Web Services sends the notification, and
   * waits 14 calendar days to retire the tasks.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAccountSettingDefaultRequestSchema: Schema<PutAccountSettingDefaultRequest> =
  s.object<PutAccountSettingDefaultRequest>(
    {
      name: namePutAccountSettingDefaultRequestSchema,
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
