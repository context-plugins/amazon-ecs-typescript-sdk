import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListContainerInstancesResponse = {
  /**
   * The list of container instances with full ARN entries for each container instance associated
   * with the specified cluster.
   */
  containerInstanceArns?: string[];
  /**
   * The nextToken value to include in a future ListContainerInstances request. When the results of
   * a ListContainerInstances request exceed maxResults, this value can be used to retrieve the next
   * page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContainerInstancesResponseSchema: Schema<ListContainerInstancesResponse> =
  s.object<ListContainerInstancesResponse>(
    {
      containerInstanceArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
