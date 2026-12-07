import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDisassociateGatewayFromClusterResponseSchema,
  type StatusDisassociateGatewayFromClusterResponse,
} from "./status-disassociate-gateway-from-cluster-response.js";

export type DisassociateGatewayFromClusterResponse = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn?: string;
  /** The Amazon Resource Name (ARN) of the cluster. */
  clusterArn?: string;
  /**
   * The status of the association. After a successful request, the status is DISASSOCIATING until
   * all routes are removed, after which the association is deleted.
   */
  status?: StatusDisassociateGatewayFromClusterResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateGatewayFromClusterResponseSchema: Schema<DisassociateGatewayFromClusterResponse> =
  s.object<DisassociateGatewayFromClusterResponse>(
    {
      gatewayArn: s.optional(s.string()),
      clusterArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusDisassociateGatewayFromClusterResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
