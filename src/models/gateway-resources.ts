import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayInfrastructureResourcesSchema,
  type GatewayInfrastructureResources,
} from "./gateway-infrastructure-resources.js";

export type GatewayResources = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn?: string;
  /** Exactly one member is set. */
  resources?: GatewayInfrastructureResources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayResourcesSchema: Schema<GatewayResources> = s.object<GatewayResources>(
  {
    gatewayArn: s.optional(s.string()),
    resources: s.optional(s.lazy(() => gatewayInfrastructureResourcesSchema)),
  },
  { additionalProperties: s.json() },
);
