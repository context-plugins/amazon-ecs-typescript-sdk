import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskDefinitionSchema, type TaskDefinition } from "./task-definition.js";

export type DeregisterTaskDefinitionResponse = {
  taskDefinition?: TaskDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterTaskDefinitionResponseSchema: Schema<DeregisterTaskDefinitionResponse> =
  s.object<DeregisterTaskDefinitionResponse>(
    {
      taskDefinition: s.optional(s.lazy(() => taskDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
