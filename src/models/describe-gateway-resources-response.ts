import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayResourcesSchema, type GatewayResources } from "./gateway-resources.js";

export type DescribeGatewayResourcesResponse = {
  gatewayResources?: GatewayResources;
  /**
   * The nextToken value to include in a future request to retrieve the next page of results. This
   * value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGatewayResourcesResponseSchema: Schema<DescribeGatewayResourcesResponse> =
  s.object<DescribeGatewayResourcesResponse>(
    {
      gatewayResources: s.optional(s.lazy(() => gatewayResourcesSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
