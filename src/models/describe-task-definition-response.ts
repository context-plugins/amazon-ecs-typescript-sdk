import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { taskDefinitionSchema, type TaskDefinition } from "./task-definition.js";

export type DescribeTaskDefinitionResponse = {
  taskDefinition?: TaskDefinition;
  /**
   * The metadata that's applied to the task definition to help you categorize and organize them.
   * Each tag consists of a key and an optional value. You define both. The following basic
   * restrictions apply to tags: Maximum number of tags per resource - 50 For each resource, each
   * tag key must be unique, and each tag key can have only one value. Maximum key length - 128
   * Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your
   * tagging schema is used across multiple services and resources, remember that other services may
   * have restrictions on allowed characters. Generall
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTaskDefinitionResponseSchema: Schema<DescribeTaskDefinitionResponse> =
  s.object<DescribeTaskDefinitionResponse>(
    {
      taskDefinition: s.optional(s.lazy(() => taskDefinitionSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
