import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachmentStateChange = {
  /** The Amazon Resource Name (ARN) of the attachment. */
  attachmentArn: string;
  /** The status of the attachment. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentStateChangeSchema: Schema<AttachmentStateChange> = s.object<AttachmentStateChange>(
  {
    attachmentArn: s.string(),
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
