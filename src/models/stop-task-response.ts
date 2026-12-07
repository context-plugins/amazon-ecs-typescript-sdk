import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskSchema, type Task } from "./task.js";

export type StopTaskResponse = {
  task?: Task;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopTaskResponseSchema: Schema<StopTaskResponse> = s.object<StopTaskResponse>(
  {
    task: s.optional(s.lazy(() => taskSchema)),
  },
  { additionalProperties: s.json() },
);
