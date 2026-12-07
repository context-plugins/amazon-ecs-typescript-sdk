import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusListTaskDefinitionFamiliesRequestSchema,
  type StatusListTaskDefinitionFamiliesRequest,
} from "./status-list-task-definition-families-request.js";

export type ListTaskDefinitionFamiliesRequest = {
  /**
   * The familyPrefix is a string that's used to filter the results of ListTaskDefinitionFamilies.
   * If you specify a familyPrefix, only task definition family names that begin with the
   * familyPrefix string are returned.
   */
  familyPrefix?: string;
  /**
   * The task definition family status to filter the ListTaskDefinitionFamilies results with. By
   * default, both ACTIVE and INACTIVE task definition families are listed. If this parameter is set
   * to ACTIVE, only task definition families that have an ACTIVE task definition revision are
   * returned. If this parameter is set to INACTIVE, only task definition families that do not have
   * any ACTIVE task definition revisions are returned. If you paginate the resulting output, be
   * sure to keep the status value constant in each subsequent request.
   */
  status?: StatusListTaskDefinitionFamiliesRequest;
  /**
   * The nextToken value returned from a ListTaskDefinitionFamilies request indicating that more
   * results are available to fulfill the request and further calls will be needed. If maxResults
   * was provided, it is possible the number of results to be fewer than maxResults. This token
   * should be treated as an opaque identifier that is only used to retrieve the next items in a
   * list and not for other programmatic purposes.
   */
  nextToken?: string;
  /**
   * The maximum number of task definition family results that ListTaskDefinitionFamilies returned
   * in paginated output. When this parameter is used, ListTaskDefinitions only returns maxResults
   * results in a single page along with a nextToken response element. The remaining results of the
   * initial request can be seen by sending another ListTaskDefinitionFamilies request with the
   * returned nextToken value. This value can be between 1 and 100. If this parameter isn't used,
   * then ListTaskDefinitionFamilies returns up to 100 results and a nextToken value if applicable.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTaskDefinitionFamiliesRequestSchema: Schema<ListTaskDefinitionFamiliesRequest> =
  s.object<ListTaskDefinitionFamiliesRequest>(
    {
      familyPrefix: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusListTaskDefinitionFamiliesRequestSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
