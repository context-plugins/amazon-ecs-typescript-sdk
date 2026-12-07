import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskSetSchema, type TaskSet } from "./task-set.js";

export type CreateTaskSetResponse = {
  taskSet?: TaskSet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTaskSetResponseSchema: Schema<CreateTaskSetResponse> = s.object<CreateTaskSetResponse>(
  {
    taskSet: s.optional(s.lazy(() => taskSetSchema)),
  },
  { additionalProperties: s.json() },
);
