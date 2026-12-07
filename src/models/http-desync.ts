import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The desync mitigation mode for the load balancers that the gateway manages, which determines how
 * the load balancers handle requests that might pose a security risk. The default is defensive.
 */
export const HttpDesync = {
  Monitor: "monitor",
  Defensive: "defensive",
  Strictest: "strictest",
} as const;
export type HttpDesync = (typeof HttpDesync)[keyof typeof HttpDesync] | (string & {});

export const httpDesyncSchema: EnumSchema<HttpDesync> = s.enumOf<HttpDesync>(HttpDesync);
