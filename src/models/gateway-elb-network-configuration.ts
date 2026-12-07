import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipAddressTypeSchema, type IpAddressType } from "./ip-address-type.js";

export type GatewayElbNetworkConfiguration = {
  /**
   * The ID of a security group that you provide to control inbound traffic to the load balancers
   * that the gateway manages. When you specify a security group, the gateway doesn't create inbound
   * rules on the security group it manages.
   */
  inboundSecurityGroup?: string;
  /**
   * The subnets for the load balancers that the gateway manages. The default is the subnets in the
   * default VPC.
   */
  subnets?: string[];
  /**
   * The IP address type for the load balancers that the gateway manages. The default is dualstack.
   */
  ipAddressType?: IpAddressType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayElbNetworkConfigurationSchema: Schema<GatewayElbNetworkConfiguration> =
  s.object<GatewayElbNetworkConfiguration>(
    {
      inboundSecurityGroup: s.optional(s.string()),
      subnets: s.optional(s.array(s.string())),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
