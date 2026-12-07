import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessTypeGatewayConnectionSchema,
  type AccessTypeGatewayConnection,
} from "./access-type-gateway-connection.js";
import {
  gatewayConnectionResourcesSchema,
  type GatewayConnectionResources,
} from "./gateway-connection-resources.js";
import { statusGatewayConnectionSchema, type StatusGatewayConnection } from "./status-gateway-connection.js";

export type GatewayConnection = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn?: string;
  /** The Amazon Resource Name (ARN) of the gateway route for the connection. */
  gatewayRouteArn?: string;
  /** The name of the service port that receives gateway-managed ingress traffic. */
  portName?: string;
  /** The URL that the gateway uses to route ingress traffic to the service. */
  serviceUrl?: string;
  /**
   * The access type of the gateway ingress path. Valid values: PUBLIC - The ingress path is
   * publicly accessible. PRIVATE - The ingress path is only accessible privately.
   */
  accessType?: AccessTypeGatewayConnection;
  /** The status of the gateway route for the connection. */
  status?: StatusGatewayConnection;
  /** Exactly one member is set. */
  resources?: GatewayConnectionResources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayConnectionSchema: Schema<GatewayConnection> = s.object<GatewayConnection>(
  {
    gatewayArn: s.optional(s.string()),
    gatewayRouteArn: s.optional(s.string()),
    portName: s.optional(s.string()),
    serviceUrl: s.optional(s.string()),
    accessType: s.optional(s.lazy(() => accessTypeGatewayConnectionSchema)),
    status: s.optional(s.lazy(() => statusGatewayConnectionSchema)),
    resources: s.optional(s.lazy(() => gatewayConnectionResourcesSchema)),
  },
  { additionalProperties: s.json() },
);
