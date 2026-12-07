import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The order to sort the results. Valid values are ASC and DESC. By default (ASC), daemon task
 * definitions are listed in ascending order by family name and revision number.
 */
export const Sort = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type Sort = (typeof Sort)[keyof typeof Sort] | (string & {});

export const sortSchema: EnumSchema<Sort> = s.enumOf<Sort>(Sort);
