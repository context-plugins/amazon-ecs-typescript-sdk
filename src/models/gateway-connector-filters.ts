import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessTypeSchema, type AccessType } from "./access-type.js";

export type GatewayConnectorFilters = {
  /**
   * The access types of the gateway ingress paths that the connector applies to. The access type
   * can be one of the following values: PUBLIC - The ingress path is publicly accessible. PRIVATE -
   * The ingress path is only accessible privately.
   */
  accessTypes?: AccessType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayConnectorFiltersSchema: Schema<GatewayConnectorFilters> =
  s.object<GatewayConnectorFilters>(
    {
      accessTypes: s.optional(s.array(s.lazy(() => accessTypeSchema))),
    },
    { additionalProperties: s.json() },
  );
