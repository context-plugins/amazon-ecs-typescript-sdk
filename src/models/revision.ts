import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The revision filter to apply. Specify LAST_REGISTERED to return only the last registered revision
 * for each daemon task definition family.
 */
export const Revision = {
  LastRegistered: "LAST_REGISTERED",
} as const;
export type Revision = (typeof Revision)[keyof typeof Revision] | (string & {});

export const revisionSchema: EnumSchema<Revision> = s.enumOf<Revision>(Revision);
