import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiscoverPollEndpointRequest = {
  /**
   * The container instance ID or full ARN of the container instance. For more information about the
   * ARN format, see Amazon Resource Name (ARN) in the Amazon ECS Developer Guide.
   */
  containerInstance?: string;
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that the container instance
   * belongs to.
   */
  cluster?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discoverPollEndpointRequestSchema: Schema<DiscoverPollEndpointRequest> =
  s.object<DiscoverPollEndpointRequest>(
    {
      containerInstance: s.optional(s.string()),
      cluster: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
