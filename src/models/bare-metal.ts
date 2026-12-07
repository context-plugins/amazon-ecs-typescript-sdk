import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to include bare metal instance types. Set to included to allow bare metal
 * instances, excluded to exclude them, or required to use only bare metal instances.
 */
export const BareMetal = {
  Included: "included",
  Required: "required",
  Excluded: "excluded",
} as const;
export type BareMetal = (typeof BareMetal)[keyof typeof BareMetal] | (string & {});

export const bareMetalSchema: EnumSchema<BareMetal> = s.enumOf<BareMetal>(BareMetal);
