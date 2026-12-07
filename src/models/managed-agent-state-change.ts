import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedAgentStateChange = {
  /** The name of the container that's associated with the managed agent. */
  containerName: string;
  /** The name of the managed agent. @default "ExecuteCommandAgent" */
  managedAgentName?: "ExecuteCommandAgent";
  /** The status of the managed agent. */
  status: string;
  /** The reason for the status of the managed agent. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedAgentStateChangeSchema: Schema<ManagedAgentStateChange> =
  s.object<ManagedAgentStateChange>(
    {
      containerName: s.string(),
      managedAgentName: s.defaulted(s.literal("ExecuteCommandAgent"), "ExecuteCommandAgent"),
      status: s.string(),
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
