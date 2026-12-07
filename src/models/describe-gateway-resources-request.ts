import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGatewayResourcesRequest = {
  /** The name or Amazon Resource Name (ARN) of the gateway. */
  gateway: string;
  /**
   * The maximum number of results that the operation returns in a single page. The maximum value is
   * 20 and the default is 10.
   */
  maxResults?: number;
  /** The nextToken value returned from a previous paginated request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGatewayResourcesRequestSchema: Schema<DescribeGatewayResourcesRequest> =
  s.object<DescribeGatewayResourcesRequest>(
    {
      gateway: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
