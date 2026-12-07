import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewayConnectorHealthCheckMatcher = {
  /** The HTTP codes that indicate a successful response from a target. */
  httpCode?: string;
  /** The gRPC codes that indicate a successful response from a target. */
  grpcCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayConnectorHealthCheckMatcherSchema: Schema<GatewayConnectorHealthCheckMatcher> =
  s.object<GatewayConnectorHealthCheckMatcher>(
    {
      httpCode: s.optional(s.string()),
      grpcCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
