import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayRouteResourcesSchema, type GatewayRouteResources } from "./gateway-route-resources.js";
import { statusActiveSchema, type StatusActive } from "./status-active.js";

export type GatewayRoute = {
  /** The Amazon Resource Name (ARN) of the gateway route. */
  gatewayRouteArn?: string;
  /** The Amazon Resource Name (ARN) of the service associated with the route. */
  serviceArn?: string;
  /** The task definition container port name that the route targets on the service. */
  serviceContainerPortName?: string;
  /** The status of the gateway route. */
  status?: StatusActive;
  /** The URL for accessing the service, including the https:// scheme. */
  serviceUrl?: string;
  /** Exactly one member is set. */
  resources?: GatewayRouteResources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayRouteSchema: Schema<GatewayRoute> = s.object<GatewayRoute>(
  {
    gatewayRouteArn: s.optional(s.string()),
    serviceArn: s.optional(s.string()),
    serviceContainerPortName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusActiveSchema)),
    serviceUrl: s.optional(s.string()),
    resources: s.optional(s.lazy(() => gatewayRouteResourcesSchema)),
  },
  { additionalProperties: s.json() },
);
