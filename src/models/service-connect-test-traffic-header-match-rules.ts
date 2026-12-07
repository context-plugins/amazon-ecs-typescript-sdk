import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceConnectTestTrafficHeaderMatchRules = {
  /**
   * The exact value that the HTTP header must match for the test traffic routing rule to apply.
   * This provides precise control over which requests are routed to the new service revision during
   * blue/green deployments.
   */
  exact: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectTestTrafficHeaderMatchRulesSchema: Schema<ServiceConnectTestTrafficHeaderMatchRules> =
  s.object<ServiceConnectTestTrafficHeaderMatchRules>(
    {
      exact: s.string(),
    },
    { additionalProperties: s.json() },
  );
