import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeSchema, type Include } from "./include.js";

export type DescribeServicesRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN)the cluster that hosts the service to
   * describe. If you do not specify a cluster, the default cluster is assumed. This parameter is
   * required if the service or services you are describing were launched in any cluster other than
   * the default cluster.
   */
  cluster?: string;
  /**
   * A list of services to describe. You may specify up to 10 services to describe in a single
   * operation.
   */
  services: string[];
  /**
   * Determines whether you want to see the resource tags for the service. If TAGS is specified, the
   * tags are included in the response. If this field is omitted, tags aren't included in the
   * response.
   */
  include?: Include[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeServicesRequestSchema: Schema<DescribeServicesRequest> =
  s.object<DescribeServicesRequest>(
    {
      cluster: s.optional(s.string()),
      services: s.array(s.string()),
      include: s.optional(s.array(s.lazy(() => includeSchema))),
    },
    { additionalProperties: s.json() },
  );
