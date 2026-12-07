import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiscoverPollEndpointResponse = {
  /** The endpoint for the Amazon ECS agent to poll. */
  endpoint?: string;
  /** The telemetry endpoint for the Amazon ECS agent. */
  telemetryEndpoint?: string;
  /**
   * The endpoint for the Amazon ECS agent to poll for Service Connect configuration. For more
   * information, see Service Connect in the Amazon Elastic Container Service Developer Guide.
   */
  serviceConnectEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discoverPollEndpointResponseSchema: Schema<DiscoverPollEndpointResponse> =
  s.object<DiscoverPollEndpointResponse>(
    {
      endpoint: s.optional(s.string()),
      telemetryEndpoint: s.optional(s.string()),
      serviceConnectEndpoint: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
