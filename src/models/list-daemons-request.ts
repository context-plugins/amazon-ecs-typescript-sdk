import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDaemonsRequest = {
  /**
   * The Amazon Resource Name (ARN) of the cluster to filter daemons by. If you do not specify a
   * cluster, the default cluster is assumed.
   */
  clusterArn?: string;
  /**
   * The Amazon Resource Names (ARNs) of the capacity providers to filter daemons by. Only daemons
   * associated with the specified capacity providers are returned.
   */
  capacityProviderArns?: string[];
  /**
   * The maximum number of daemon results that ListDaemons returned in paginated output. When this
   * parameter is used, ListDaemons only returns maxResults results in a single page along with a
   * nextToken response element. The remaining results of the initial request can be seen by sending
   * another ListDaemons request with the returned nextToken value. This value can be between 1 and
   * 100. If this parameter isn't used, then ListDaemons returns up to 100 results and a nextToken
   * value if applicable.
   */
  maxResults?: number;
  /**
   * The nextToken value returned from a ListDaemons request indicating that more results are
   * available to fulfill the request and further calls will be needed. If maxResults was provided,
   * it's possible for the number of results to be fewer than maxResults. This token should be
   * treated as an opaque identifier that is only used to retrieve the next items in a list and not
   * for other programmatic purposes.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDaemonsRequestSchema: Schema<ListDaemonsRequest> = s.object<ListDaemonsRequest>(
  {
    clusterArn: s.optional(s.string()),
    capacityProviderArns: s.optional(s.array(s.string())),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
