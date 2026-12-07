import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateContainerAgentRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that your container instance
   * is running on. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /**
   * The container instance ID or full ARN entries for the container instance where you would like
   * to update the Amazon ECS container agent.
   */
  containerInstance: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContainerAgentRequestSchema: Schema<UpdateContainerAgentRequest> =
  s.object<UpdateContainerAgentRequest>(
    {
      cluster: s.optional(s.string()),
      containerInstance: s.string(),
    },
    { additionalProperties: s.json() },
  );
