import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceConnectTestTrafficHeaderMatchRulesSchema,
  type ServiceConnectTestTrafficHeaderMatchRules,
} from "./service-connect-test-traffic-header-match-rules.js";

export type ServiceConnectTestTrafficHeaderRules = {
  /**
   * The name of the HTTP header to examine for test traffic routing. Common examples include custom
   * headers like X-Test-Version or X-Canary-Request that can be used to identify test traffic.
   */
  name: string;
  value?: ServiceConnectTestTrafficHeaderMatchRules;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectTestTrafficHeaderRulesSchema: Schema<ServiceConnectTestTrafficHeaderRules> =
  s.object<ServiceConnectTestTrafficHeaderRules>(
    {
      name: s.string(),
      value: s.optional(s.lazy(() => serviceConnectTestTrafficHeaderMatchRulesSchema)),
    },
    { additionalProperties: s.json() },
  );
