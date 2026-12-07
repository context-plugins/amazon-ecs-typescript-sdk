import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubmitContainerStateChangeResponse = {
  /** Acknowledgement of the state change. */
  acknowledgment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submitContainerStateChangeResponseSchema: Schema<SubmitContainerStateChangeResponse> =
  s.object<SubmitContainerStateChangeResponse>(
    {
      acknowledgment: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
