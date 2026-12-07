import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The desync mitigation mode for the load balancers that the gateway manages. */
export const HttpDesyncVariantPkkmuh = {
  Monitor: "monitor",
  Defensive: "defensive",
  Strictest: "strictest",
} as const;
export type HttpDesyncVariantPkkmuh =
  | (typeof HttpDesyncVariantPkkmuh)[keyof typeof HttpDesyncVariantPkkmuh]
  | (string & {});

export const httpDesyncVariantPkkmuhSchema: EnumSchema<HttpDesyncVariantPkkmuh> =
  s.enumOf<HttpDesyncVariantPkkmuh>(HttpDesyncVariantPkkmuh);
