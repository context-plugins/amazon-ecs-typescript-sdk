import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) that identifies the resource to list the tags for. Currently,
   * the supported resources are Amazon ECS tasks, services, task definitions, clusters, and
   * container instances.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceRequestSchema: Schema<ListTagsForResourceRequest> =
  s.object<ListTagsForResourceRequest>(
    {
      resourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
