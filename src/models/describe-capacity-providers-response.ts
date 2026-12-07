import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityProviderSchema, type CapacityProvider } from "./capacity-provider.js";
import { failureSchema, type Failure } from "./failure.js";

export type DescribeCapacityProvidersResponse = {
  /** The list of capacity providers. */
  capacityProviders?: CapacityProvider[];
  /** Any failures associated with the call. */
  failures?: Failure[];
  /**
   * The nextToken value to include in a future DescribeCapacityProviders request. When the results
   * of a DescribeCapacityProviders request exceed maxResults, this value can be used to retrieve
   * the next page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityProvidersResponseSchema: Schema<DescribeCapacityProvidersResponse> =
  s.object<DescribeCapacityProvidersResponse>(
    {
      capacityProviders: s.optional(s.array(s.lazy(() => capacityProviderSchema))),
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
