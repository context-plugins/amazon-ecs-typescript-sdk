import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListServicesResponse = {
  /** The list of full ARN entries for each service that's associated with the specified cluster. */
  serviceArns?: string[];
  /**
   * The nextToken value to include in a future ListServices request. When the results of a
   * ListServices request exceed maxResults, this value can be used to retrieve the next page of
   * results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServicesResponseSchema: Schema<ListServicesResponse> = s.object<ListServicesResponse>(
  {
    serviceArns: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
