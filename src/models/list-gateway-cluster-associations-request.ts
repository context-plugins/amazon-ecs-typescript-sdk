import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusListGatewayClusterAssociationsRequestSchema,
  type StatusListGatewayClusterAssociationsRequest,
} from "./status-list-gateway-cluster-associations-request.js";

export type ListGatewayClusterAssociationsRequest = {
  /** The name or Amazon Resource Name (ARN) of a gateway to filter the results by. */
  gateway?: string;
  /** The name or Amazon Resource Name (ARN) of a cluster to filter the results by. */
  cluster?: string;
  /** The association status to filter the results by. */
  status?: StatusListGatewayClusterAssociationsRequest[];
  /**
   * The maximum number of results that the operation returns in a single page. The default is 100.
   */
  maxResults?: number;
  /** The nextToken value returned from a previous paginated request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewayClusterAssociationsRequestSchema: Schema<ListGatewayClusterAssociationsRequest> =
  s.object<ListGatewayClusterAssociationsRequest>(
    {
      gateway: s.optional(s.string()),
      cluster: s.optional(s.string()),
      status: s.optional(s.array(s.lazy(() => statusListGatewayClusterAssociationsRequestSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
