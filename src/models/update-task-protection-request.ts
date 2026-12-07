import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateTaskProtectionRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that
   * the task sets exist in.
   */
  cluster: string;
  /** A list of up to 10 task IDs or full ARN entries. */
  tasks: string[];
  /**
   * Specify true to mark a task for protection and false to unset protection, making it eligible
   * for termination.
   */
  protectionEnabled: boolean;
  /**
   * If you set protectionEnabled to true, you can specify the duration for task protection in
   * minutes. You can specify a value from 1 minute to up to 2,880 minutes (48 hours). During this
   * time, your task will not be terminated by scale-in events from Service Auto Scaling or
   * deployments. After this time period lapses, protectionEnabled will be reset to false. If you
   * don’t specify the time, then the task is automatically protected for 120 minutes (2 hours).
   */
  expiresInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTaskProtectionRequestSchema: Schema<UpdateTaskProtectionRequest> =
  s.object<UpdateTaskProtectionRequest>(
    {
      cluster: s.string(),
      tasks: s.array(s.string()),
      protectionEnabled: s.boolean(),
      expiresInMinutes: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
