import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGatewayClusterAssociationSummarySchema,
  type StatusGatewayClusterAssociationSummary,
} from "./status-gateway-cluster-association-summary.js";

export type GatewayClusterAssociationSummary = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn?: string;
  /** The Amazon Resource Name (ARN) of the cluster. */
  clusterArn?: string;
  /** The status of the association. */
  status?: StatusGatewayClusterAssociationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayClusterAssociationSummarySchema: Schema<GatewayClusterAssociationSummary> =
  s.object<GatewayClusterAssociationSummary>(
    {
      gatewayArn: s.optional(s.string()),
      clusterArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusGatewayClusterAssociationSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
