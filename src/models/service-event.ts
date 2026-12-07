import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceEvent = {
  /** The ID string for the event. */
  id?: string;
  /** The Unix timestamp for the time when the event was triggered. */
  createdAt?: Date;
  /** The event message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceEventSchema: Schema<ServiceEvent> = s.object<ServiceEvent>(
  {
    id: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
