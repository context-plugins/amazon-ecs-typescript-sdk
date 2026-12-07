import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Session = {
  /** The ID of the execute command session. */
  sessionId?: string;
  /**
   * A URL to the managed agent on the container that the SSM Session Manager client uses to send
   * commands and receive output from the container.
   */
  streamUrl?: string;
  /**
   * An encrypted token value containing session and caller information. It's used to authenticate
   * the connection to the container.
   */
  tokenValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSchema: Schema<Session> = s.object<Session>(
  {
    sessionId: s.optional(s.string()),
    streamUrl: s.optional(s.string()),
    tokenValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
