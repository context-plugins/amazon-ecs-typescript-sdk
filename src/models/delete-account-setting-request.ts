import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type DeleteAccountSettingRequest = {
  /**
   * The resource name to disable the account setting for. If serviceLongArnFormat is specified, the
   * ARN for your Amazon ECS services is affected. If taskLongArnFormat is specified, the ARN and
   * resource ID for your Amazon ECS tasks is affected. If containerInstanceLongArnFormat is
   * specified, the ARN and resource ID for your Amazon ECS container instances is affected. If
   * awsvpcTrunking is specified, the ENI limit for your Amazon ECS container instances is affected.
   */
  name: Name;
  /**
   * The Amazon Resource Name (ARN) of the principal. It can be a user, role, or the root user. If
   * you specify the root user, it disables the account setting for all users, roles, and the root
   * user of the account unless a user or role explicitly overrides these settings. If this field is
   * omitted, the setting is changed only for the authenticated user. In order to use this
   * parameter, you must be the root user, or the principal.
   */
  principalArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAccountSettingRequestSchema: Schema<DeleteAccountSettingRequest> =
  s.object<DeleteAccountSettingRequest>(
    {
      name: nameSchema,
      principalArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
