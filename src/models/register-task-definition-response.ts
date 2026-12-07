import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { taskDefinitionSchema, type TaskDefinition } from "./task-definition.js";

export type RegisterTaskDefinitionResponse = {
  taskDefinition?: TaskDefinition;
  /** The list of tags associated with the task definition. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerTaskDefinitionResponseSchema: Schema<RegisterTaskDefinitionResponse> =
  s.object<RegisterTaskDefinitionResponse>(
    {
      taskDefinition: s.optional(s.lazy(() => taskDefinitionSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
