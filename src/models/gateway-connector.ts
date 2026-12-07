import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayConnectorFiltersSchema, type GatewayConnectorFilters } from "./gateway-connector-filters.js";
import {
  gatewayConnectorHealthCheckSchema,
  type GatewayConnectorHealthCheck,
} from "./gateway-connector-health-check.js";

export type GatewayConnector = {
  /** The name of the service port that the gateway routes ingress traffic to. */
  portName: string;
  healthCheck?: GatewayConnectorHealthCheck;
  filters?: GatewayConnectorFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayConnectorSchema: Schema<GatewayConnector> = s.object<GatewayConnector>(
  {
    portName: s.string(),
    healthCheck: s.optional(s.lazy(() => gatewayConnectorHealthCheckSchema)),
    filters: s.optional(s.lazy(() => gatewayConnectorFiltersSchema)),
  },
  { additionalProperties: s.json() },
);
