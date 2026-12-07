import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to include instance types with local storage. Set to included to allow local
 * storage, excluded to exclude it, or required to use only instances with local storage.
 */
export const LocalStorage = {
  Included: "included",
  Required: "required",
  Excluded: "excluded",
} as const;
export type LocalStorage = (typeof LocalStorage)[keyof typeof LocalStorage] | (string & {});

export const localStorageSchema: EnumSchema<LocalStorage> = s.enumOf<LocalStorage>(LocalStorage);
