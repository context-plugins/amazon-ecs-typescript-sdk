import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayConnectorHealthCheckMatcherSchema,
  type GatewayConnectorHealthCheckMatcher,
} from "./gateway-connector-health-check-matcher.js";
import { healthCheckProtocolSchema, type HealthCheckProtocol } from "./health-check-protocol.js";

export type GatewayConnectorHealthCheck = {
  /**
   * The protocol that the gateway uses to perform health checks. Valid values: HTTP - Health checks
   * are performed over HTTP. HTTPS - Health checks are performed over HTTPS.
   */
  healthCheckProtocol?: HealthCheckProtocol;
  /** The port that the gateway uses to perform health checks on the targets. */
  healthCheckPort?: number;
  /** The destination path for health check requests. */
  healthCheckPath?: string;
  /**
   * The amount of time, in seconds, during which no response from a target means a failed health
   * check.
   */
  healthCheckTimeoutSeconds?: number;
  /** The approximate amount of time, in seconds, between health checks of an individual target. */
  healthCheckIntervalSeconds?: number;
  /**
   * The number of consecutive successful health checks that a target must pass before the gateway
   * considers it healthy.
   */
  healthyThresholdCount?: number;
  /**
   * The number of consecutive failed health checks that a target must fail before the gateway
   * considers it unhealthy.
   */
  unhealthyThresholdCount?: number;
  matcher?: GatewayConnectorHealthCheckMatcher;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayConnectorHealthCheckSchema: Schema<GatewayConnectorHealthCheck> =
  s.object<GatewayConnectorHealthCheck>(
    {
      healthCheckProtocol: s.optional(s.lazy(() => healthCheckProtocolSchema)),
      healthCheckPort: s.optional(s.int()),
      healthCheckPath: s.optional(s.string()),
      healthCheckTimeoutSeconds: s.optional(s.int()),
      healthCheckIntervalSeconds: s.optional(s.int()),
      healthyThresholdCount: s.optional(s.int()),
      unhealthyThresholdCount: s.optional(s.int()),
      matcher: s.optional(s.lazy(() => gatewayConnectorHealthCheckMatcherSchema)),
    },
    { additionalProperties: s.json() },
  );
