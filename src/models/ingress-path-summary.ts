import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessTypeAmazonEc2ContainerServiceExpressGatewayServiceApiSchema,
  type AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi,
} from "./access-type-amazon-ec2-container-service-express-gateway-service-api.js";

export type IngressPathSummary = {
  /** The type of access to the endpoint for the Express service. */
  accessType: AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi;
  /** The endpoint for access to the service. */
  endpoint: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingressPathSummarySchema: Schema<IngressPathSummary> = s.object<IngressPathSummary>(
  {
    accessType: accessTypeAmazonEc2ContainerServiceExpressGatewayServiceApiSchema,
    endpoint: s.string(),
  },
  { additionalProperties: s.json() },
);
