import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceConnectTestTrafficHeaderRulesSchema,
  type ServiceConnectTestTrafficHeaderRules,
} from "./service-connect-test-traffic-header-rules.js";

export type ServiceConnectTestTrafficRules = {
  header: ServiceConnectTestTrafficHeaderRules;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectTestTrafficRulesSchema: Schema<ServiceConnectTestTrafficRules> =
  s.object<ServiceConnectTestTrafficRules>(
    {
      header: serviceConnectTestTrafficHeaderRulesSchema,
    },
    { additionalProperties: s.json() },
  );
