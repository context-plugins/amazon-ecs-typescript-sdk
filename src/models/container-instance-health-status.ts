import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceHealthCheckResultSchema,
  type InstanceHealthCheckResult,
} from "./instance-health-check-result.js";
import { overallStatusSchema, type OverallStatus } from "./overall-status.js";

export type ContainerInstanceHealthStatus = {
  /**
   * The overall health status of the container instance. This is an aggregate status of all
   * container instance health checks.
   */
  overallStatus?: OverallStatus;
  /** An array of objects representing the details of the container instance health status. */
  details?: InstanceHealthCheckResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerInstanceHealthStatusSchema: Schema<ContainerInstanceHealthStatus> =
  s.object<ContainerInstanceHealthStatus>(
    {
      overallStatus: s.optional(s.lazy(() => overallStatusSchema)),
      details: s.optional(s.array(s.lazy(() => instanceHealthCheckResultSchema))),
    },
    { additionalProperties: s.json() },
  );
