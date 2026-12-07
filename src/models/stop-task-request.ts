import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopTaskRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task to stop.
   * If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /** Thefull Amazon Resource Name (ARN) of the task. */
  task: string;
  /**
   * An optional message specified when a task is stopped. For example, if you're using a custom
   * scheduler, you can use this parameter to specify the reason for stopping the task here, and the
   * message appears in subsequent DescribeTasks&gt; API operations on this task.
   */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopTaskRequestSchema: Schema<StopTaskRequest> = s.object<StopTaskRequest>(
  {
    cluster: s.optional(s.string()),
    task: s.string(),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
