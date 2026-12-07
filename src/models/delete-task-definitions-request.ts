import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTaskDefinitionsRequest = {
  /**
   * The family and revision (family:revision) or full Amazon Resource Name (ARN) of the task
   * definition to delete. You must specify a revision. You can specify up to 10 task definitions as
   * a comma separated list.
   */
  taskDefinitions: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTaskDefinitionsRequestSchema: Schema<DeleteTaskDefinitionsRequest> =
  s.object<DeleteTaskDefinitionsRequest>(
    {
      taskDefinitions: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
