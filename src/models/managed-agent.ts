import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAmazonEc2ContainerServiceTasksApiSchema,
  type NameAmazonEc2ContainerServiceTasksApi,
} from "./name-amazon-ec2-container-service-tasks-api.js";

export type ManagedAgent = {
  /** The Unix timestamp for the time when the managed agent was last started. */
  lastStartedAt?: Date;
  /**
   * The name of the managed agent. When the execute command feature is turned on, the managed agent
   * name is ExecuteCommandAgent.
   */
  name?: NameAmazonEc2ContainerServiceTasksApi;
  /** The reason for why the managed agent is in the state it is in. */
  reason?: string;
  /** The last known status of the managed agent. */
  lastStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedAgentSchema: Schema<ManagedAgent> = s.object<ManagedAgent>(
  {
    lastStartedAt: s.optional(s.dateTime()),
    name: s.optional(s.lazy(() => nameAmazonEc2ContainerServiceTasksApiSchema)),
    reason: s.optional(s.string()),
    lastStatus: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
