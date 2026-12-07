import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayAlbTestTrafficRulesSchema,
  type GatewayAlbTestTrafficRules,
} from "./gateway-alb-test-traffic-rules.js";
import {
  gatewayElbAccessLogConfigurationSchema,
  type GatewayElbAccessLogConfiguration,
} from "./gateway-elb-access-log-configuration.js";
import { httpDesyncVariantPkkmuhSchema, type HttpDesyncVariantPkkmuh } from "./http-desync-variant-pkkmuh.js";
import {
  updateGatewayNetworkConfigurationSchema,
  type UpdateGatewayNetworkConfiguration,
} from "./update-gateway-network-configuration.js";

export type UpdateGatewayAlbConfiguration = {
  networkConfiguration?: UpdateGatewayNetworkConfiguration;
  /** The maximum number of Application Load Balancers that the gateway manages. */
  maxAlbCount?: number;
  /**
   * The Amazon Resource Name (ARN) of the WAF web ACL to associate with the load balancers that the
   * gateway manages.
   */
  webAclArn?: string;
  accessLogs?: GatewayElbAccessLogConfiguration;
  /** The desync mitigation mode for the load balancers that the gateway manages. */
  httpDesync?: HttpDesyncVariantPkkmuh;
  testTrafficRules?: GatewayAlbTestTrafficRules;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGatewayAlbConfigurationSchema: Schema<UpdateGatewayAlbConfiguration> =
  s.object<UpdateGatewayAlbConfiguration>(
    {
      networkConfiguration: s.optional(s.lazy(() => updateGatewayNetworkConfigurationSchema)),
      maxAlbCount: s.optional(s.int()),
      webAclArn: s.optional(s.string()),
      accessLogs: s.optional(s.lazy(() => gatewayElbAccessLogConfigurationSchema)),
      httpDesync: s.optional(s.lazy(() => httpDesyncVariantPkkmuhSchema)),
      testTrafficRules: s.optional(s.lazy(() => gatewayAlbTestTrafficRulesSchema)),
      _keysMap: {
        webAclArn: "webACLArn",
      },
    },
    { additionalProperties: s.json() },
  );
