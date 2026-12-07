import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusListContainerInstancesRequestSchema,
  type StatusListContainerInstancesRequest,
} from "./status-list-container-instances-request.js";

export type ListContainerInstancesRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container
   * instances to list. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /**
   * You can filter the results of a ListContainerInstances operation with cluster query language
   * statements. For more information, see Cluster Query Language in the Amazon Elastic Container
   * Service Developer Guide.
   */
  filter?: string;
  /**
   * The nextToken value returned from a ListContainerInstances request indicating that more results
   * are available to fulfill the request and further calls are needed. If maxResults was provided,
   * it's possible the number of results to be fewer than maxResults. This token should be treated
   * as an opaque identifier that is only used to retrieve the next items in a list and not for
   * other programmatic purposes.
   */
  nextToken?: string;
  /**
   * The maximum number of container instance results that ListContainerInstances returned in
   * paginated output. When this parameter is used, ListContainerInstances only returns maxResults
   * results in a single page along with a nextToken response element. The remaining results of the
   * initial request can be seen by sending another ListContainerInstances request with the returned
   * nextToken value. This value can be between 1 and 100. If this parameter isn't used, then
   * ListContainerInstances returns up to 100 results and a nextToken value if applicable.
   */
  maxResults?: number;
  /**
   * Filters the container instances by status. For example, if you specify the DRAINING status, the
   * results include only container instances that have been set to DRAINING using
   * UpdateContainerInstancesState. If you don't specify this parameter, the The default is to
   * include container instances set to all states other than INACTIVE.
   */
  status?: StatusListContainerInstancesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContainerInstancesRequestSchema: Schema<ListContainerInstancesRequest> =
  s.object<ListContainerInstancesRequest>(
    {
      cluster: s.optional(s.string()),
      filter: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusListContainerInstancesRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
