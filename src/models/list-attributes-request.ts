import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAttributesRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster to list attributes. If you do
   * not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /** The type of the target to list attributes with. @default "container-instance" */
  targetType?: "container-instance";
  /** The name of the attribute to filter the results with. */
  attributeName?: string;
  /**
   * The value of the attribute to filter results with. You must also specify an attribute name to
   * use this parameter.
   */
  attributeValue?: string;
  /**
   * The nextToken value returned from a ListAttributes request indicating that more results are
   * available to fulfill the request and further calls are needed. If maxResults was provided, it's
   * possible the number of results to be fewer than maxResults. This token should be treated as an
   * opaque identifier that is only used to retrieve the next items in a list and not for other
   * programmatic purposes.
   */
  nextToken?: string;
  /**
   * The maximum number of cluster results that ListAttributes returned in paginated output. When
   * this parameter is used, ListAttributes only returns maxResults results in a single page along
   * with a nextToken response element. The remaining results of the initial request can be seen by
   * sending another ListAttributes request with the returned nextToken value. This value can be
   * between 1 and 100. If this parameter isn't used, then ListAttributes returns up to 100 results
   * and a nextToken value if applicable.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAttributesRequestSchema: Schema<ListAttributesRequest> = s.object<ListAttributesRequest>(
  {
    cluster: s.optional(s.string()),
    targetType: s.defaulted(s.literal("container-instance"), "container-instance"),
    attributeName: s.optional(s.string()),
    attributeValue: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
