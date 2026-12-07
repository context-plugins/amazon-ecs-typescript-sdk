import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterTaskDefinitionRequest = {
  /**
   * The family and revision (family:revision) or full Amazon Resource Name (ARN) of the task
   * definition to deregister. You must specify a revision.
   */
  taskDefinition: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterTaskDefinitionRequestSchema: Schema<DeregisterTaskDefinitionRequest> =
  s.object<DeregisterTaskDefinitionRequest>(
    {
      taskDefinition: s.string(),
    },
    { additionalProperties: s.json() },
  );
