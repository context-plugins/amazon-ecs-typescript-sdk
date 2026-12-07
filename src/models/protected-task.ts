import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedTask = {
  /** The task ARN. */
  taskArn?: string;
  /**
   * The protection status of the task. If scale-in protection is on for a task, the value is true.
   * Otherwise, it is false.
   */
  protectionEnabled?: boolean;
  /** The epoch time when protection for the task will expire. */
  expirationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedTaskSchema: Schema<ProtectedTask> = s.object<ProtectedTask>(
  {
    taskArn: s.optional(s.string()),
    protectionEnabled: s.optional(s.boolean()),
    expirationDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
