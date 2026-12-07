import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExpressGatewayServiceNetworkConfiguration = {
  /** The IDs of the security groups associated with the Express service. */
  securityGroups?: string[];
  /** The IDs of the subnets associated with the Express service. */
  subnets?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressGatewayServiceNetworkConfigurationSchema: Schema<ExpressGatewayServiceNetworkConfiguration> =
  s.object<ExpressGatewayServiceNetworkConfiguration>(
    {
      securityGroups: s.optional(s.array(s.string())),
      subnets: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
