import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The access type of the gateway ingress path. Valid values: PUBLIC - The ingress path is publicly
 * accessible. PRIVATE - The ingress path is only accessible privately.
 */
export const AccessTypeGatewayConnection = {
  Public: "PUBLIC",
  Private: "PRIVATE",
} as const;
export type AccessTypeGatewayConnection =
  | (typeof AccessTypeGatewayConnection)[keyof typeof AccessTypeGatewayConnection]
  | (string & {});

export const accessTypeGatewayConnectionSchema: EnumSchema<AccessTypeGatewayConnection> =
  s.enumOf<AccessTypeGatewayConnection>(AccessTypeGatewayConnection);
