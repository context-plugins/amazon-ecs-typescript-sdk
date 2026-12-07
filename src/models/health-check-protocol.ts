import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol that the gateway uses to perform health checks. Valid values: HTTP - Health checks
 * are performed over HTTP. HTTPS - Health checks are performed over HTTPS.
 */
export const HealthCheckProtocol = {
  Http: "HTTP",
  Https: "HTTPS",
} as const;
export type HealthCheckProtocol =
  | (typeof HealthCheckProtocol)[keyof typeof HealthCheckProtocol]
  | (string & {});

export const healthCheckProtocolSchema: EnumSchema<HealthCheckProtocol> =
  s.enumOf<HealthCheckProtocol>(HealthCheckProtocol);
