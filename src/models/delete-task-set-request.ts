import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTaskSetRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that
   * the task set found in to delete.
   */
  cluster: string;
  /**
   * The short name or full Amazon Resource Name (ARN) of the service that hosts the task set to
   * delete.
   */
  service: string;
  /** The task set ID or full Amazon Resource Name (ARN) of the task set to delete. */
  taskSet: string;
  /** If true, you can delete a task set even if it hasn't been scaled down to zero. */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTaskSetRequestSchema: Schema<DeleteTaskSetRequest> = s.object<DeleteTaskSetRequest>(
  {
    cluster: s.string(),
    service: s.string(),
    taskSet: s.string(),
    force: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
