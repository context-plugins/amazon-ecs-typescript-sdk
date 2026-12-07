import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusListGatewaysRequestSchema,
  type StatusListGatewaysRequest,
} from "./status-list-gateways-request.js";

export type ListGatewaysRequest = {
  /** The gateway names to filter the results by. You can specify up to 10 names. */
  names?: string[];
  /** The gateway statuses to filter the results by. */
  status?: StatusListGatewaysRequest[];
  /**
   * The maximum number of gateway results that ListGateways returns in a single page. The default
   * is 100.
   */
  maxResults?: number;
  /**
   * The nextToken value returned from a previous paginated ListGateways request where maxResults
   * was used and the results exceeded the value of that parameter. Pagination continues from the
   * end of the previous results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewaysRequestSchema: Schema<ListGatewaysRequest> = s.object<ListGatewaysRequest>(
  {
    names: s.optional(s.array(s.string())),
    status: s.optional(s.array(s.lazy(() => statusListGatewaysRequestSchema))),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
