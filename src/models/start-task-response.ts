import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureSchema, type Failure } from "./failure.js";
import { taskSchema, type Task } from "./task.js";

export type StartTaskResponse = {
  /**
   * A full description of the tasks that were started. Each task that was successfully placed on
   * your container instances is described.
   */
  tasks?: Task[];
  /** Any failures associated with the call. */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startTaskResponseSchema: Schema<StartTaskResponse> = s.object<StartTaskResponse>(
  {
    tasks: s.optional(s.array(s.lazy(() => taskSchema))),
    failures: s.optional(s.array(s.lazy(() => failureSchema))),
  },
  { additionalProperties: s.json() },
);
