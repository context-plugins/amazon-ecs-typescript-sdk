import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The health status for the task. It's determined by the health of the essential containers in the
 * task. If all essential containers in the task are reporting as HEALTHY, the task status also
 * reports as HEALTHY. If any essential containers in the task are reporting as UNHEALTHY or
 * UNKNOWN, the task status also reports as UNHEALTHY or UNKNOWN. The Amazon ECS container agent
 * doesn't monitor or report on Docker health checks that are embedded in a container image and not
 * specified in the container definition. For example, this includes those specified in a parent
 * image or from the image's Dockerfil
 */
export const HealthStatusTask = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
  Unknown: "UNKNOWN",
} as const;
export type HealthStatusTask = (typeof HealthStatusTask)[keyof typeof HealthStatusTask] | (string & {});

export const healthStatusTaskSchema: EnumSchema<HealthStatusTask> =
  s.enumOf<HealthStatusTask>(HealthStatusTask);
