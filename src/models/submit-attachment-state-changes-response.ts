import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubmitAttachmentStateChangesResponse = {
  /** Acknowledgement of the state change. */
  acknowledgment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submitAttachmentStateChangesResponseSchema: Schema<SubmitAttachmentStateChangesResponse> =
  s.object<SubmitAttachmentStateChangesResponse>(
    {
      acknowledgment: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
