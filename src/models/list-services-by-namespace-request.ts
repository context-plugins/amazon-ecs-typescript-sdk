import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListServicesByNamespaceRequest = {
  /**
   * The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace to list the
   * services in. Tasks that run in a namespace can use short names to connect to services in the
   * namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks
   * connect through a managed proxy container that collects logs and metrics for increased
   * visibility. Only the tasks that Amazon ECS services create are supported with Service Connect.
   * For more information, see Service Connect in the Amazon Elastic Container Service Developer
   * Guide.
   */
  namespace: string;
  /**
   * The nextToken value that's returned from a ListServicesByNamespace request. It indicates that
   * more results are available to fulfill the request and further calls are needed. If maxResults
   * is returned, it is possible the number of results is less than maxResults.
   */
  nextToken?: string;
  /**
   * The maximum number of service results that ListServicesByNamespace returns in paginated output.
   * When this parameter is used, ListServicesByNamespace only returns maxResults results in a
   * single page along with a nextToken response element. The remaining results of the initial
   * request can be seen by sending another ListServicesByNamespace request with the returned
   * nextToken value. This value can be between 1 and 100. If this parameter isn't used, then
   * ListServicesByNamespace returns up to 10 results and a nextToken value if applicable.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServicesByNamespaceRequestSchema: Schema<ListServicesByNamespaceRequest> =
  s.object<ListServicesByNamespaceRequest>(
    {
      namespace: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
