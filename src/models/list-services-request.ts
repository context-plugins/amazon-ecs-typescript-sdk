import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTypeListServicesRequestSchema,
  type LaunchTypeListServicesRequest,
} from "./launch-type-list-services-request.js";
import {
  resourceManagementTypeListServicesRequestSchema,
  type ResourceManagementTypeListServicesRequest,
} from "./resource-management-type-list-services-request.js";
import {
  schedulingStrategyListServicesRequestSchema,
  type SchedulingStrategyListServicesRequest,
} from "./scheduling-strategy-list-services-request.js";

export type ListServicesRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the
   * ListServices results. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /**
   * The nextToken value returned from a ListServices request indicating that more results are
   * available to fulfill the request and further calls will be needed. If maxResults was provided,
   * it is possible the number of results to be fewer than maxResults. This token should be treated
   * as an opaque identifier that is only used to retrieve the next items in a list and not for
   * other programmatic purposes.
   */
  nextToken?: string;
  /**
   * The maximum number of service results that ListServices returned in paginated output. When this
   * parameter is used, ListServices only returns maxResults results in a single page along with a
   * nextToken response element. The remaining results of the initial request can be seen by sending
   * another ListServices request with the returned nextToken value. This value can be between 1 and
   * 100. If this parameter isn't used, then ListServices returns up to 10 results and a nextToken
   * value if applicable.
   */
  maxResults?: number;
  /** The launch type to use when filtering the ListServices results. */
  launchType?: LaunchTypeListServicesRequest;
  /** The scheduling strategy to use when filtering the ListServices results. */
  schedulingStrategy?: SchedulingStrategyListServicesRequest;
  /** The resourceManagementType type to use when filtering the ListServices results. */
  resourceManagementType?: ResourceManagementTypeListServicesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServicesRequestSchema: Schema<ListServicesRequest> = s.object<ListServicesRequest>(
  {
    cluster: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    launchType: s.optional(s.lazy(() => launchTypeListServicesRequestSchema)),
    schedulingStrategy: s.optional(s.lazy(() => schedulingStrategyListServicesRequestSchema)),
    resourceManagementType: s.optional(s.lazy(() => resourceManagementTypeListServicesRequestSchema)),
  },
  { additionalProperties: s.json() },
);
