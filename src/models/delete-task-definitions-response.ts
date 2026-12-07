import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureSchema, type Failure } from "./failure.js";
import { taskDefinitionSchema, type TaskDefinition } from "./task-definition.js";

export type DeleteTaskDefinitionsResponse = {
  /** The list of deleted task definitions. */
  taskDefinitions?: TaskDefinition[];
  /** Any failures associated with the call. */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTaskDefinitionsResponseSchema: Schema<DeleteTaskDefinitionsResponse> =
  s.object<DeleteTaskDefinitionsResponse>(
    {
      taskDefinitions: s.optional(s.array(s.lazy(() => taskDefinitionSchema))),
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
    },
    { additionalProperties: s.json() },
  );
