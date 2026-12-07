import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { settingSchema, type Setting } from "./setting.js";

export type ListAccountSettingsResponse = {
  /** The account settings for the resource. */
  settings?: Setting[];
  /**
   * The nextToken value to include in a future ListAccountSettings request. When the results of a
   * ListAccountSettings request exceed maxResults, this value can be used to retrieve the next page
   * of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountSettingsResponseSchema: Schema<ListAccountSettingsResponse> =
  s.object<ListAccountSettingsResponse>(
    {
      settings: s.optional(s.array(s.lazy(() => settingSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
