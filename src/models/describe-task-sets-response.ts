import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureSchema, type Failure } from "./failure.js";
import { taskSetSchema, type TaskSet } from "./task-set.js";

export type DescribeTaskSetsResponse = {
  /** The list of task sets described. */
  taskSets?: TaskSet[];
  /** Any failures associated with the call. */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTaskSetsResponseSchema: Schema<DescribeTaskSetsResponse> =
  s.object<DescribeTaskSetsResponse>(
    {
      taskSets: s.optional(s.array(s.lazy(() => taskSetSchema))),
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
    },
    { additionalProperties: s.json() },
  );
