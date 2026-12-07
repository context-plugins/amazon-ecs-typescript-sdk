import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureSchema, type Failure } from "./failure.js";
import { protectedTaskSchema, type ProtectedTask } from "./protected-task.js";

export type UpdateTaskProtectionResponse = {
  /**
   * A list of tasks with the following information. taskArn: The task ARN. protectionEnabled: The
   * protection status of the task. If scale-in protection is turned on for a task, the value is
   * true. Otherwise, it is false. expirationDate: The epoch time when protection for the task will
   * expire.
   */
  protectedTasks?: ProtectedTask[];
  /** Any failures associated with the call. */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTaskProtectionResponseSchema: Schema<UpdateTaskProtectionResponse> =
  s.object<UpdateTaskProtectionResponse>(
    {
      protectedTasks: s.optional(s.array(s.lazy(() => protectedTaskSchema))),
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
    },
    { additionalProperties: s.json() },
  );
