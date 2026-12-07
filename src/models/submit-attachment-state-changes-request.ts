import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentStateChangeSchema, type AttachmentStateChange } from "./attachment-state-change.js";

export type SubmitAttachmentStateChangesRequest = {
  /**
   * The short name or full ARN of the cluster that hosts the container instance the attachment
   * belongs to.
   */
  cluster?: string;
  /** Any attachments associated with the state change request. */
  attachments: AttachmentStateChange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submitAttachmentStateChangesRequestSchema: Schema<SubmitAttachmentStateChangesRequest> =
  s.object<SubmitAttachmentStateChangesRequest>(
    {
      cluster: s.optional(s.string()),
      attachments: s.array(s.lazy(() => attachmentStateChangeSchema)),
    },
    { additionalProperties: s.json() },
  );
