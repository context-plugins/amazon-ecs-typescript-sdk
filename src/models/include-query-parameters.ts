import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to include query parameters in Service Connect access logs. When enabled, query
 * parameters from HTTP requests are included in the access logs. Consider security and privacy
 * implications when enabling this feature, as query parameters may contain sensitive information
 * such as request IDs and tokens. By default, this parameter is DISABLED.
 */
export const IncludeQueryParameters = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type IncludeQueryParameters =
  | (typeof IncludeQueryParameters)[keyof typeof IncludeQueryParameters]
  | (string & {});

export const includeQueryParametersSchema: EnumSchema<IncludeQueryParameters> =
  s.enumOf<IncludeQueryParameters>(IncludeQueryParameters);
