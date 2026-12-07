import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { elbGatewayResourcesSchema, type ElbGatewayResources } from "./elb-gateway-resources.js";

/** Exactly one member is set. */
export type GatewayInfrastructureResources = {
  /** The Application Load Balancer resource groups for a host-based, shared ALB gateway. */
  hostSharedAlb?: ElbGatewayResources[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayInfrastructureResourcesSchema: Schema<GatewayInfrastructureResources> =
  s.object<GatewayInfrastructureResources>(
    {
      hostSharedAlb: s.optional(s.array(s.lazy(() => elbGatewayResourcesSchema))),
    },
    { additionalProperties: s.json() },
  );
