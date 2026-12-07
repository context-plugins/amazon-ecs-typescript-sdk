import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeSchema, type Include } from "./include.js";

export type DescribeCapacityProvidersRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of one or more capacity providers. Up to 100
   * capacity providers can be described in an action.
   */
  capacityProviders?: string[];
  /**
   * The name of the cluster to describe capacity providers for. When specified, only capacity
   * providers associated with this cluster are returned, including Amazon ECS Managed Instances
   * capacity providers.
   */
  cluster?: string;
  /**
   * Specifies whether or not you want to see the resource tags for the capacity provider. If TAGS
   * is specified, the tags are included in the response. If this field is omitted, tags aren't
   * included in the response.
   */
  include?: Include[];
  /**
   * The maximum number of account setting results returned by DescribeCapacityProviders in
   * paginated output. When this parameter is used, DescribeCapacityProviders only returns
   * maxResults results in a single page along with a nextToken response element. The remaining
   * results of the initial request can be seen by sending another DescribeCapacityProviders request
   * with the returned nextToken value. This value can be between 1 and 10. If this parameter is not
   * used, then DescribeCapacityProviders returns up to 10 results and a nextToken value if
   * applicable.
   */
  maxResults?: number;
  /**
   * The nextToken value returned from a previous paginated DescribeCapacityProviders request where
   * maxResults was used and the results exceeded the value of that parameter. Pagination continues
   * from the end of the previous results that returned the nextToken value. This token should be
   * treated as an opaque identifier that is only used to retrieve the next items in a list and not
   * for other programmatic purposes.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityProvidersRequestSchema: Schema<DescribeCapacityProvidersRequest> =
  s.object<DescribeCapacityProvidersRequest>(
    {
      capacityProviders: s.optional(s.array(s.string())),
      cluster: s.optional(s.string()),
      include: s.optional(s.array(s.lazy(() => includeSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
