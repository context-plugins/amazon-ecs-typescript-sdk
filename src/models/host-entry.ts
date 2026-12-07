import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HostEntry = {
  /** The hostname to use in the /etc/hosts entry. */
  hostname: string;
  /** The IP address to use in the /etc/hosts entry. */
  ipAddress: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostEntrySchema: Schema<HostEntry> = s.object<HostEntry>(
  {
    hostname: s.string(),
    ipAddress: s.string(),
  },
  { additionalProperties: s.json() },
);
