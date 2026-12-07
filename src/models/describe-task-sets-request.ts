import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeSchema, type Include } from "./include.js";

export type DescribeTaskSetsRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that
   * the task sets exist in.
   */
  cluster: string;
  /**
   * The short name or full Amazon Resource Name (ARN) of the service that the task sets exist in.
   */
  service: string;
  /** The ID or full Amazon Resource Name (ARN) of task sets to describe. */
  taskSets?: string[];
  /**
   * Specifies whether to see the resource tags for the task set. If TAGS is specified, the tags are
   * included in the response. If this field is omitted, tags aren't included in the response.
   */
  include?: Include[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTaskSetsRequestSchema: Schema<DescribeTaskSetsRequest> =
  s.object<DescribeTaskSetsRequest>(
    {
      cluster: s.string(),
      service: s.string(),
      taskSets: s.optional(s.array(s.string())),
      include: s.optional(s.array(s.lazy(() => includeSchema))),
    },
    { additionalProperties: s.json() },
  );
