import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayConnectionAlbResourcesSchema,
  type GatewayConnectionAlbResources,
} from "./gateway-connection-alb-resources.js";

/** Exactly one member is set. */
export type GatewayConnectionResources = {
  /** The Application Load Balancer resources for a host-based, shared ALB gateway. */
  hostSharedAlb?: GatewayConnectionAlbResources[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayConnectionResourcesSchema: Schema<GatewayConnectionResources> =
  s.object<GatewayConnectionResources>(
    {
      hostSharedAlb: s.optional(s.array(s.lazy(() => gatewayConnectionAlbResourcesSchema))),
    },
    { additionalProperties: s.json() },
  );
