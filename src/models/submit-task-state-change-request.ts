import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentStateChangeSchema, type AttachmentStateChange } from "./attachment-state-change.js";
import { containerStateChangeSchema, type ContainerStateChange } from "./container-state-change.js";
import { managedAgentStateChangeSchema, type ManagedAgentStateChange } from "./managed-agent-state-change.js";

export type SubmitTaskStateChangeRequest = {
  /** The short name or full Amazon Resource Name (ARN) of the cluster that hosts the task. */
  cluster?: string;
  /** The task ID or full ARN of the task in the state change request. */
  task?: string;
  /** The status of the state change request. */
  status?: string;
  /** The reason for the state change request. */
  reason?: string;
  /** Any containers that's associated with the state change request. */
  containers?: ContainerStateChange[];
  /** Any attachments associated with the state change request. */
  attachments?: AttachmentStateChange[];
  /** The details for the managed agent that's associated with the task. */
  managedAgents?: ManagedAgentStateChange[];
  /** The Unix timestamp for the time when the container image pull started. */
  pullStartedAt?: Date;
  /** The Unix timestamp for the time when the container image pull completed. */
  pullStoppedAt?: Date;
  /** The Unix timestamp for the time when the task execution stopped. */
  executionStoppedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submitTaskStateChangeRequestSchema: Schema<SubmitTaskStateChangeRequest> =
  s.object<SubmitTaskStateChangeRequest>(
    {
      cluster: s.optional(s.string()),
      task: s.optional(s.string()),
      status: s.optional(s.string()),
      reason: s.optional(s.string()),
      containers: s.optional(s.array(s.lazy(() => containerStateChangeSchema))),
      attachments: s.optional(s.array(s.lazy(() => attachmentStateChangeSchema))),
      managedAgents: s.optional(s.array(s.lazy(() => managedAgentStateChangeSchema))),
      pullStartedAt: s.optional(s.dateTime()),
      pullStoppedAt: s.optional(s.dateTime()),
      executionStoppedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
