import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTasksResponse = {
  /** The list of task ARN entries for the ListTasks request. */
  taskArns?: string[];
  /**
   * The nextToken value to include in a future ListTasks request. When the results of a ListTasks
   * request exceed maxResults, this value can be used to retrieve the next page of results. This
   * value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTasksResponseSchema: Schema<ListTasksResponse> = s.object<ListTasksResponse>(
  {
    taskArns: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
