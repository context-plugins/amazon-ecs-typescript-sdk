import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayClusterAssociationSummarySchema,
  type GatewayClusterAssociationSummary,
} from "./gateway-cluster-association-summary.js";

export type ListGatewayClusterAssociationsResponse = {
  /** The gateway-cluster associations that match the request. */
  gatewayClusterAssociations?: GatewayClusterAssociationSummary[];
  /**
   * The nextToken value to include in a future request to retrieve the next page of results. This
   * value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewayClusterAssociationsResponseSchema: Schema<ListGatewayClusterAssociationsResponse> =
  s.object<ListGatewayClusterAssociationsResponse>(
    {
      gatewayClusterAssociations: s.optional(s.array(s.lazy(() => gatewayClusterAssociationSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
