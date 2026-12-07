import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createdAtSchema, type CreatedAt } from "./created-at.js";
import {
  statusListServiceDeploymentsRequestSchema,
  type StatusListServiceDeploymentsRequest,
} from "./status-list-service-deployments-request.js";

export type ListServiceDeploymentsRequest = {
  /** The ARN or name of the service */
  service: string;
  /**
   * The cluster that hosts the service. This can either be the cluster name or ARN. Starting April
   * 15, 2023, Amazon Web Services will not onboard new customers to Amazon Elastic Inference (EI),
   * and will help current customers migrate their workloads to options that offer better price and
   * performance. If you don't specify a cluster, default is used.
   */
  cluster?: string;
  /**
   * An optional filter you can use to narrow the results. If you do not specify a status, then all
   * status values are included in the result.
   */
  status?: StatusListServiceDeploymentsRequest[];
  createdAt?: CreatedAt;
  /**
   * The nextToken value returned from a ListServiceDeployments request indicating that more results
   * are available to fulfill the request and further calls are needed. If you provided maxResults,
   * it's possible the number of results is fewer than maxResults.
   */
  nextToken?: string;
  /**
   * The maximum number of service deployment results that ListServiceDeployments returned in
   * paginated output. When this parameter is used, ListServiceDeployments only returns maxResults
   * results in a single page along with a nextToken response element. The remaining results of the
   * initial request can be seen by sending another ListServiceDeployments request with the returned
   * nextToken value. This value can be between 1 and 100. If this parameter isn't used, then
   * ListServiceDeployments returns up to 20 results and a nextToken value if applicable.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServiceDeploymentsRequestSchema: Schema<ListServiceDeploymentsRequest> =
  s.object<ListServiceDeploymentsRequest>(
    {
      service: s.string(),
      cluster: s.optional(s.string()),
      status: s.optional(s.array(s.lazy(() => statusListServiceDeploymentsRequestSchema))),
      createdAt: s.optional(s.lazy(() => createdAtSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
