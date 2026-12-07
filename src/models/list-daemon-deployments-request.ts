import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createdAtSchema, type CreatedAt } from "./created-at.js";
import {
  statusListDaemonDeploymentsRequestSchema,
  type StatusListDaemonDeploymentsRequest,
} from "./status-list-daemon-deployments-request.js";

export type ListDaemonDeploymentsRequest = {
  /** The Amazon Resource Name (ARN) of the daemon to list deployments for. */
  daemonArn: string;
  /**
   * An optional filter to narrow the ListDaemonDeployments results by deployment status. If you
   * don't specify a status, all deployments are returned.
   */
  status?: StatusListDaemonDeploymentsRequest[];
  createdAt?: CreatedAt;
  /**
   * The maximum number of daemon deployment results that ListDaemonDeployments returned in
   * paginated output. When this parameter is used, ListDaemonDeployments only returns maxResults
   * results in a single page along with a nextToken response element. The remaining results of the
   * initial request can be seen by sending another ListDaemonDeployments request with the returned
   * nextToken value. This value can be between 1 and 100. If this parameter isn't used, then
   * ListDaemonDeployments returns up to 20 results and a nextToken value if applicable.
   */
  maxResults?: number;
  /**
   * The nextToken value returned from a ListDaemonDeployments request indicating that more results
   * are available to fulfill the request and further calls will be needed. If maxResults was
   * provided, it's possible for the number of results to be fewer than maxResults. This token
   * should be treated as an opaque identifier that is only used to retrieve the next items in a
   * list and not for other programmatic purposes.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDaemonDeploymentsRequestSchema: Schema<ListDaemonDeploymentsRequest> =
  s.object<ListDaemonDeploymentsRequest>(
    {
      daemonArn: s.string(),
      status: s.optional(s.array(s.lazy(() => statusListDaemonDeploymentsRequestSchema))),
      createdAt: s.optional(s.lazy(() => createdAtSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
