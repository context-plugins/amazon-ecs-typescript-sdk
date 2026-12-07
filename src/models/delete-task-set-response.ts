import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskSetSchema, type TaskSet } from "./task-set.js";

export type DeleteTaskSetResponse = {
  taskSet?: TaskSet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTaskSetResponseSchema: Schema<DeleteTaskSetResponse> = s.object<DeleteTaskSetResponse>(
  {
    taskSet: s.optional(s.lazy(() => taskSetSchema)),
  },
  { additionalProperties: s.json() },
);
