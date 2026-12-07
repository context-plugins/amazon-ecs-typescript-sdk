import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format for Service Connect access log output. Choose TEXT for human-readable logs or JSON for
 * structured data that integrates well with log analysis tools.
 */
export const Format = {
  Text: "TEXT",
  Json: "JSON",
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

export const formatSchema: EnumSchema<Format> = s.enumOf<Format>(Format);
