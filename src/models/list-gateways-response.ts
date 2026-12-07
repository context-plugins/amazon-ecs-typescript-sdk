import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewaySummarySchema, type GatewaySummary } from "./gateway-summary.js";

export type ListGatewaysResponse = {
  /** The list of gateways that match the request. */
  gateways?: GatewaySummary[];
  /**
   * The nextToken value to include in a future ListGateways request. When the results of a
   * ListGateways request exceed maxResults, this value can be used to retrieve the next page of
   * results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewaysResponseSchema: Schema<ListGatewaysResponse> = s.object<ListGatewaysResponse>(
  {
    gateways: s.optional(s.array(s.lazy(() => gatewaySummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
