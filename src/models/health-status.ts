import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The health status of the container. If health checks aren't configured for this container in its
 * task definition, then it reports the health status as UNKNOWN.
 */
export const HealthStatus = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
  Unknown: "UNKNOWN",
} as const;
export type HealthStatus = (typeof HealthStatus)[keyof typeof HealthStatus] | (string & {});

export const healthStatusSchema: EnumSchema<HealthStatus> = s.enumOf<HealthStatus>(HealthStatus);
