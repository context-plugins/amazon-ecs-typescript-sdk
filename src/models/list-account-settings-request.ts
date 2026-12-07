import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameListAccountSettingsRequestSchema,
  type NameListAccountSettingsRequest,
} from "./name-list-account-settings-request.js";

export type ListAccountSettingsRequest = {
  /** The name of the account setting you want to list the settings for. */
  name?: NameListAccountSettingsRequest;
  /**
   * The value of the account settings to filter results with. You must also specify an account
   * setting name to use this parameter.
   */
  value?: string;
  /**
   * The ARN of the principal, which can be a user, role, or the root user. If this field is
   * omitted, the account settings are listed only for the authenticated user. In order to use this
   * parameter, you must be the root user, or the principal. Federated users assume the account
   * setting of the root user and can't have explicit account settings set for them.
   */
  principalArn?: string;
  /**
   * Determines whether to return the effective settings. If true, the account settings for the root
   * user or the default setting for the principalArn are returned. If false, the account settings
   * for the principalArn are returned if they're set. Otherwise, no account settings are returned.
   */
  effectiveSettings?: boolean;
  /**
   * The nextToken value returned from a ListAccountSettings request indicating that more results
   * are available to fulfill the request and further calls will be needed. If maxResults was
   * provided, it's possible the number of results to be fewer than maxResults. This token should be
   * treated as an opaque identifier that is only used to retrieve the next items in a list and not
   * for other programmatic purposes.
   */
  nextToken?: string;
  /**
   * The maximum number of account setting results returned by ListAccountSettings in paginated
   * output. When this parameter is used, ListAccountSettings only returns maxResults results in a
   * single page along with a nextToken response element. The remaining results of the initial
   * request can be seen by sending another ListAccountSettings request with the returned nextToken
   * value. This value can be between 1 and 10. If this parameter isn't used, then
   * ListAccountSettings returns up to 10 results and a nextToken value if applicable.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountSettingsRequestSchema: Schema<ListAccountSettingsRequest> =
  s.object<ListAccountSettingsRequest>(
    {
      name: s.optional(s.lazy(() => nameListAccountSettingsRequestSchema)),
      value: s.optional(s.string()),
      principalArn: s.optional(s.string()),
      effectiveSettings: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
