import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the gateway is publicly accessible (PUBLIC) or private (PRIVATE). The gateway
 * derives this value from its scheme when you create the gateway, and the value is immutable.
 */
export const AccessTypeAmazonEc2ContainerServiceGatewayApi = {
  Public: "PUBLIC",
  Private: "PRIVATE",
} as const;
export type AccessTypeAmazonEc2ContainerServiceGatewayApi =
  | (typeof AccessTypeAmazonEc2ContainerServiceGatewayApi)[keyof typeof AccessTypeAmazonEc2ContainerServiceGatewayApi]
  | (string & {});

export const accessTypeAmazonEc2ContainerServiceGatewayApiSchema: EnumSchema<AccessTypeAmazonEc2ContainerServiceGatewayApi> =
  s.enumOf<AccessTypeAmazonEc2ContainerServiceGatewayApi>(AccessTypeAmazonEc2ContainerServiceGatewayApi);
