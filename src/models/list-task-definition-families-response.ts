import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTaskDefinitionFamiliesResponse = {
  /** The list of task definition family names that match the ListTaskDefinitionFamilies request. */
  families?: string[];
  /**
   * The nextToken value to include in a future ListTaskDefinitionFamilies request. When the results
   * of a ListTaskDefinitionFamilies request exceed maxResults, this value can be used to retrieve
   * the next page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTaskDefinitionFamiliesResponseSchema: Schema<ListTaskDefinitionFamiliesResponse> =
  s.object<ListTaskDefinitionFamiliesResponse>(
    {
      families: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
