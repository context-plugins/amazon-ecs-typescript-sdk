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
import {
  gatewayElbNetworkConfigurationSchema,
  type GatewayElbNetworkConfiguration,
} from "./gateway-elb-network-configuration.js";
import { httpDesyncVariantPkkmuhSchema, type HttpDesyncVariantPkkmuh } from "./http-desync-variant-pkkmuh.js";
import { protocolSchema, type Protocol } from "./protocol.js";
import {
  schemeDescribeGatewayAlbConfigurationSchema,
  type SchemeDescribeGatewayAlbConfiguration,
} from "./scheme-describe-gateway-alb-configuration.js";

export type DescribeGatewayAlbConfiguration = {
  networkConfiguration?: GatewayElbNetworkConfiguration;
  /** Specifies whether the load balancers the gateway manages are internet-facing or internal. */
  scheme?: SchemeDescribeGatewayAlbConfiguration;
  accessLogs?: GatewayElbAccessLogConfiguration;
  /**
   * The Amazon Resource Name (ARN) of the WAF web ACL associated with the load balancers that the
   * gateway manages.
   */
  webAclArn?: string;
  /**
   * The port that the load balancer listener uses is 443. The gateway supports only HTTPS at port
   * 443.
   */
  port?: number;
  /** The protocol for the load balancer listener is HTTPS. No other protocol is supported. */
  protocol?: Protocol;
  /** The maximum number of Application Load Balancers that the gateway manages. */
  maxAlbCount?: number;
  /** The current number of Application Load Balancers that the gateway has allocated. */
  currentAlbCount?: number;
  /** The desync mitigation mode for the load balancers that the gateway manages. */
  httpDesync?: HttpDesyncVariantPkkmuh;
  testTrafficRules?: GatewayAlbTestTrafficRules;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGatewayAlbConfigurationSchema: Schema<DescribeGatewayAlbConfiguration> =
  s.object<DescribeGatewayAlbConfiguration>(
    {
      networkConfiguration: s.optional(s.lazy(() => gatewayElbNetworkConfigurationSchema)),
      scheme: s.optional(s.lazy(() => schemeDescribeGatewayAlbConfigurationSchema)),
      accessLogs: s.optional(s.lazy(() => gatewayElbAccessLogConfigurationSchema)),
      webAclArn: s.optional(s.string()),
      port: s.optional(s.int()),
      protocol: s.optional(s.lazy(() => protocolSchema)),
      maxAlbCount: s.optional(s.int()),
      currentAlbCount: s.optional(s.int()),
      httpDesync: s.optional(s.lazy(() => httpDesyncVariantPkkmuhSchema)),
      testTrafficRules: s.optional(s.lazy(() => gatewayAlbTestTrafficRulesSchema)),
      _keysMap: {
        webAclArn: "webACLArn",
      },
    },
    { additionalProperties: s.json() },
  );
