import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureSchema, type Failure } from "./failure.js";
import { taskSchema, type Task } from "./task.js";

export type RunTaskResponse = {
  /**
   * A full description of the tasks that were run. The tasks that were successfully placed on your
   * cluster are described here.
   */
  tasks?: Task[];
  /**
   * Any failures associated with the call. For information about how to address failures, see
   * Service event messages and API failure reasons in the Amazon Elastic Container Service
   * Developer Guide.
   */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runTaskResponseSchema: Schema<RunTaskResponse> = s.object<RunTaskResponse>(
  {
    tasks: s.optional(s.array(s.lazy(() => taskSchema))),
    failures: s.optional(s.array(s.lazy(() => failureSchema))),
  },
  { additionalProperties: s.json() },
);
