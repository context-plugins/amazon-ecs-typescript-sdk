import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListClustersResponse = {
  /**
   * The list of full Amazon Resource Name (ARN) entries for each cluster that's associated with
   * your account.
   */
  clusterArns?: string[];
  /**
   * The nextToken value to include in a future ListClusters request. When the results of a
   * ListClusters request exceed maxResults, this value can be used to retrieve the next page of
   * results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClustersResponseSchema: Schema<ListClustersResponse> = s.object<ListClustersResponse>(
  {
    clusterArns: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
