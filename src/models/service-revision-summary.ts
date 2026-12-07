import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceRevisionSummary = {
  /** The ARN of the service revision. */
  arn?: string;
  /** The number of requested tasks for the service revision. */
  requestedTaskCount?: number;
  /** The number of running tasks for the service revision. */
  runningTaskCount?: number;
  /** The number of pending tasks for the service revision. */
  pendingTaskCount?: number;
  /**
   * The percentage of test traffic that is directed to this service revision. This value represents
   * a snapshot of the traffic distribution and may not reflect real-time changes during active
   * deployments. Valid values are 0.0 to 100.0.
   */
  requestedTestTrafficWeight?: number;
  /**
   * The percentage of production traffic that is directed to this service revision. This value
   * represents a snapshot of the traffic distribution and may not reflect real-time changes during
   * active deployments. Valid values are 0.0 to 100.0.
   */
  requestedProductionTrafficWeight?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceRevisionSummarySchema: Schema<ServiceRevisionSummary> = s.object<ServiceRevisionSummary>(
  {
    arn: s.optional(s.string()),
    requestedTaskCount: s.optional(s.int()),
    runningTaskCount: s.optional(s.int()),
    pendingTaskCount: s.optional(s.int()),
    requestedTestTrafficWeight: s.optional(s.float64()),
    requestedProductionTrafficWeight: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
