import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the load balancers the gateway manages are internet-facing or internal. The
 * default is internet-facing.
 */
export const Scheme = {
  InternetFacing: "internet-facing",
  Internal: "internal",
} as const;
export type Scheme = (typeof Scheme)[keyof typeof Scheme] | (string & {});

export const schemeSchema: EnumSchema<Scheme> = s.enumOf<Scheme>(Scheme);
