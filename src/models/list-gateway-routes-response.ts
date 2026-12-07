import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayRouteSummarySchema, type GatewayRouteSummary } from "./gateway-route-summary.js";

export type ListGatewayRoutesResponse = {
  /** The gateway routes that match the request. */
  gatewayRoutes?: GatewayRouteSummary[];
  /**
   * The nextToken value to include in a future request to retrieve the next page of results. This
   * value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewayRoutesResponseSchema: Schema<ListGatewayRoutesResponse> =
  s.object<ListGatewayRoutesResponse>(
    {
      gatewayRoutes: s.optional(s.array(s.lazy(() => gatewayRouteSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
