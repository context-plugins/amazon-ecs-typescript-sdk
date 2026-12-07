import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceCurrentRevisionSummary = {
  /** The ARN of the current service revision. */
  arn?: string;
  /** The number of requested tasks in the current service revision */
  requestedTaskCount?: number;
  /** The number of running tasks of the current service revision */
  runningTaskCount?: number;
  /** The number of pending tasks in the current service revision */
  pendingTaskCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceCurrentRevisionSummarySchema: Schema<ServiceCurrentRevisionSummary> =
  s.object<ServiceCurrentRevisionSummary>(
    {
      arn: s.optional(s.string()),
      requestedTaskCount: s.optional(s.int()),
      runningTaskCount: s.optional(s.int()),
      pendingTaskCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
