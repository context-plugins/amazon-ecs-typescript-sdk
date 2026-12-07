import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";
import { includeQueryParametersSchema, type IncludeQueryParameters } from "./include-query-parameters.js";

export type ServiceConnectAccessLogConfiguration = {
  /**
   * The format for Service Connect access log output. Choose TEXT for human-readable logs or JSON
   * for structured data that integrates well with log analysis tools.
   */
  format: Format;
  /**
   * Specifies whether to include query parameters in Service Connect access logs. When enabled,
   * query parameters from HTTP requests are included in the access logs. Consider security and
   * privacy implications when enabling this feature, as query parameters may contain sensitive
   * information such as request IDs and tokens. By default, this parameter is DISABLED.
   */
  includeQueryParameters?: IncludeQueryParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectAccessLogConfigurationSchema: Schema<ServiceConnectAccessLogConfiguration> =
  s.object<ServiceConnectAccessLogConfiguration>(
    {
      format: formatSchema,
      includeQueryParameters: s.optional(s.lazy(() => includeQueryParametersSchema)),
    },
    { additionalProperties: s.json() },
  );
