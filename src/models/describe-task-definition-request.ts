import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeSchema, type Include } from "./include.js";

export type DescribeTaskDefinitionRequest = {
  /**
   * The family for the latest ACTIVE revision, family and revision (family:revision) for a specific
   * revision in the family, or full Amazon Resource Name (ARN) of the task definition to describe.
   */
  taskDefinition: string;
  /**
   * Determines whether to see the resource tags for the task definition. If TAGS is specified, the
   * tags are included in the response. If this field is omitted, tags aren't included in the
   * response.
   */
  include?: Include[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTaskDefinitionRequestSchema: Schema<DescribeTaskDefinitionRequest> =
  s.object<DescribeTaskDefinitionRequest>(
    {
      taskDefinition: s.string(),
      include: s.optional(s.array(s.lazy(() => includeSchema))),
    },
    { additionalProperties: s.json() },
  );
