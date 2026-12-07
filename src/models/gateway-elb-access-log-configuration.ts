import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayElbAccessLogDestinationSchema,
  type GatewayElbAccessLogDestination,
} from "./gateway-elb-access-log-destination.js";

export type GatewayElbAccessLogConfiguration = {
  /** Exactly one member is set. */
  destination?: GatewayElbAccessLogDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayElbAccessLogConfigurationSchema: Schema<GatewayElbAccessLogConfiguration> =
  s.object<GatewayElbAccessLogConfiguration>(
    {
      destination: s.optional(s.lazy(() => gatewayElbAccessLogDestinationSchema)),
    },
    { additionalProperties: s.json() },
  );
