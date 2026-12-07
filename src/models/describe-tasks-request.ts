import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeSchema, type Include } from "./include.js";

export type DescribeTasksRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task or tasks
   * to describe. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /** A list of up to 100 task IDs or full ARN entries. */
  tasks: string[];
  /**
   * Specifies whether you want to see the resource tags for the task. If TAGS is specified, the
   * tags are included in the response. If this field is omitted, tags aren't included in the
   * response.
   */
  include?: Include[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTasksRequestSchema: Schema<DescribeTasksRequest> = s.object<DescribeTasksRequest>(
  {
    cluster: s.optional(s.string()),
    tasks: s.array(s.string()),
    include: s.optional(s.array(s.lazy(() => includeSchema))),
  },
  { additionalProperties: s.json() },
);
