import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonEc2ContainerServiceGatewayApiSchema,
  type StatusAmazonEc2ContainerServiceGatewayApi,
} from "./status-amazon-ec2-container-service-gateway-api.js";

export type AssociateGatewayWithClusterResponse = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn?: string;
  /** The Amazon Resource Name (ARN) of the cluster. */
  clusterArn?: string;
  /** The status of the association. A new association is ACTIVE. */
  status?: StatusAmazonEc2ContainerServiceGatewayApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateGatewayWithClusterResponseSchema: Schema<AssociateGatewayWithClusterResponse> =
  s.object<AssociateGatewayWithClusterResponse>(
    {
      gatewayArn: s.optional(s.string()),
      clusterArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonEc2ContainerServiceGatewayApiSchema)),
    },
    { additionalProperties: s.json() },
  );
