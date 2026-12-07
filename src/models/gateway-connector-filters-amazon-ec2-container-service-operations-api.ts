import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessTypeGatewayConnectorFiltersSchema,
  type AccessTypeGatewayConnectorFilters,
} from "./access-type-gateway-connector-filters.js";

export type GatewayConnectorFiltersAmazonEc2ContainerServiceOperationsApi = {
  /**
   * The access types of the gateway ingress paths that the connector applies to. The access type
   * can be one of the following values: PUBLIC - The ingress path is publicly accessible. PRIVATE -
   * The ingress path is only accessible privately.
   */
  accessTypes?: AccessTypeGatewayConnectorFilters[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayConnectorFiltersAmazonEc2ContainerServiceOperationsApiSchema: Schema<GatewayConnectorFiltersAmazonEc2ContainerServiceOperationsApi> =
  s.object<GatewayConnectorFiltersAmazonEc2ContainerServiceOperationsApi>(
    {
      accessTypes: s.optional(s.array(s.lazy(() => accessTypeGatewayConnectorFiltersSchema))),
    },
    { additionalProperties: s.json() },
  );
