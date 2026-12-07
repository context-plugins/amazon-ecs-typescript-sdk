import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkBindingSchema, type NetworkBinding } from "./network-binding.js";

export type SubmitContainerStateChangeRequest = {
  /** The short name or full ARN of the cluster that hosts the container. */
  cluster?: string;
  /** The task ID or full Amazon Resource Name (ARN) of the task that hosts the container. */
  task?: string;
  /** The name of the container. */
  containerName?: string;
  /** The ID of the Docker container. */
  runtimeId?: string;
  /** The status of the state change request. */
  status?: string;
  /** The exit code that's returned for the state change request. */
  exitCode?: number;
  /** The reason for the state change request. */
  reason?: string;
  /** The network bindings of the container. */
  networkBindings?: NetworkBinding[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submitContainerStateChangeRequestSchema: Schema<SubmitContainerStateChangeRequest> =
  s.object<SubmitContainerStateChangeRequest>(
    {
      cluster: s.optional(s.string()),
      task: s.optional(s.string()),
      containerName: s.optional(s.string()),
      runtimeId: s.optional(s.string()),
      status: s.optional(s.string()),
      exitCode: s.optional(s.int()),
      reason: s.optional(s.string()),
      networkBindings: s.optional(s.array(s.lazy(() => networkBindingSchema))),
    },
    { additionalProperties: s.json() },
  );
