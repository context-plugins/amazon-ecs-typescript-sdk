import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTaskDefinitionsResponse = {
  /**
   * The list of task definition Amazon Resource Name (ARN) entries for the ListTaskDefinitions
   * request.
   */
  taskDefinitionArns?: string[];
  /**
   * The nextToken value to include in a future ListTaskDefinitions request. When the results of a
   * ListTaskDefinitions request exceed maxResults, this value can be used to retrieve the next page
   * of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTaskDefinitionsResponseSchema: Schema<ListTaskDefinitionsResponse> =
  s.object<ListTaskDefinitionsResponse>(
    {
      taskDefinitionArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
