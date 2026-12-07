import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of access to the endpoint for the Express service. */
export const AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi = {
  Public: "PUBLIC",
  Private: "PRIVATE",
} as const;
export type AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi =
  | (typeof AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi)[keyof typeof AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi]
  | (string & {});

export const accessTypeAmazonEc2ContainerServiceExpressGatewayServiceApiSchema: EnumSchema<AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi> =
  s.enumOf<AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi>(
    AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi,
  );
