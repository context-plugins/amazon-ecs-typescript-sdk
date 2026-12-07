import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateGatewayNetworkConfiguration = {
  /**
   * The ID of a security group that you provide to control inbound traffic to the load balancers
   * that the gateway manages. When you specify a security group, the gateway doesn't create inbound
   * rules on the security group it manages.
   */
  inboundSecurityGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGatewayNetworkConfigurationSchema: Schema<UpdateGatewayNetworkConfiguration> =
  s.object<UpdateGatewayNetworkConfiguration>(
    {
      inboundSecurityGroup: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
