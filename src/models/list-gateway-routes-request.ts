import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusListGatewayRoutesRequestSchema,
  type StatusListGatewayRoutesRequest,
} from "./status-list-gateway-routes-request.js";

export type ListGatewayRoutesRequest = {
  /** The name or Amazon Resource Name (ARN) of a gateway to filter the results by. */
  gateway?: string;
  /** The name or Amazon Resource Name (ARN) of a cluster to filter the results by. */
  cluster?: string;
  /**
   * The name or Amazon Resource Name (ARN) of a service to filter the results by. Because services
   * can span clusters, a service name isn't necessarily unique and can match multiple services.
   */
  service?: string;
  /** The name of a task definition container port to filter the results by. */
  serviceContainerPortName?: string;
  /** The gateway route status to filter the results by. */
  status?: StatusListGatewayRoutesRequest[];
  /**
   * The maximum number of results that the operation returns in a single page. The default is 100.
   */
  maxResults?: number;
  /** The nextToken value returned from a previous paginated request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewayRoutesRequestSchema: Schema<ListGatewayRoutesRequest> =
  s.object<ListGatewayRoutesRequest>(
    {
      gateway: s.optional(s.string()),
      cluster: s.optional(s.string()),
      service: s.optional(s.string()),
      serviceContainerPortName: s.optional(s.string()),
      status: s.optional(s.array(s.lazy(() => statusListGatewayRoutesRequestSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
