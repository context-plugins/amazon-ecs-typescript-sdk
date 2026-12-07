import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkInterface = {
  /** The attachment ID for the network interface. */
  attachmentId?: string;
  /** The private IPv4 address for the network interface. */
  privateIpv4Address?: string;
  /** The private IPv6 address for the network interface. */
  ipv6Address?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceSchema: Schema<NetworkInterface> = s.object<NetworkInterface>(
  {
    attachmentId: s.optional(s.string()),
    privateIpv4Address: s.optional(s.string()),
    ipv6Address: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
