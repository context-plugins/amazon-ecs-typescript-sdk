import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayTestTrafficHeaderSchema,
  type GatewayTestTrafficHeader,
} from "./gateway-test-traffic-header.js";

export type GatewayAlbTestTrafficRules = {
  header?: GatewayTestTrafficHeader;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayAlbTestTrafficRulesSchema: Schema<GatewayAlbTestTrafficRules> =
  s.object<GatewayAlbTestTrafficRules>(
    {
      header: s.optional(s.lazy(() => gatewayTestTrafficHeaderSchema)),
    },
    { additionalProperties: s.json() },
  );
