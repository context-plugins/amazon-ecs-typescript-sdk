import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayRouteAlbResourcesSchema,
  type GatewayRouteAlbResources,
} from "./gateway-route-alb-resources.js";

/** Exactly one member is set. */
export type GatewayRouteResources = {
  /** The Application Load Balancer resources for a host-based, shared ALB gateway. */
  hostSharedAlb?: GatewayRouteAlbResources[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayRouteResourcesSchema: Schema<GatewayRouteResources> = s.object<GatewayRouteResources>(
  {
    hostSharedAlb: s.optional(s.array(s.lazy(() => gatewayRouteAlbResourcesSchema))),
  },
  { additionalProperties: s.json() },
);
