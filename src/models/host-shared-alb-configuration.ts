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
import { httpDesyncSchema, type HttpDesync } from "./http-desync.js";
import { protocolSchema, type Protocol } from "./protocol.js";
import { schemeSchema, type Scheme } from "./scheme.js";

export type HostSharedAlbConfiguration = {
  networkConfiguration?: GatewayElbNetworkConfiguration;
  /**
   * Specifies whether the load balancers the gateway manages are internet-facing or internal. The
   * default is internet-facing.
   */
  scheme?: Scheme;
  /**
   * The Amazon Resource Name (ARN) of the WAF web ACL to associate with the load balancers that the
   * gateway manages.
   */
  webAclArn?: string;
  accessLogs?: GatewayElbAccessLogConfiguration;
  /**
   * The port that the load balancer listener uses is 443. The gateway supports only HTTPS at port
   * 443.
   */
  port?: number;
  /** The protocol for the load balancer listener is HTTPS. No other protocol is supported. */
  protocol?: Protocol;
  /**
   * The maximum number of Application Load Balancers that the gateway manages. The default is 10.
   */
  maxAlbCount?: number;
  /**
   * The desync mitigation mode for the load balancers that the gateway manages, which determines
   * how the load balancers handle requests that might pose a security risk. The default is
   * defensive.
   */
  httpDesync?: HttpDesync;
  testTrafficRules?: GatewayAlbTestTrafficRules;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostSharedAlbConfigurationSchema: Schema<HostSharedAlbConfiguration> =
  s.object<HostSharedAlbConfiguration>(
    {
      networkConfiguration: s.optional(s.lazy(() => gatewayElbNetworkConfigurationSchema)),
      scheme: s.optional(s.lazy(() => schemeSchema)),
      webAclArn: s.optional(s.string()),
      accessLogs: s.optional(s.lazy(() => gatewayElbAccessLogConfigurationSchema)),
      port: s.optional(s.int()),
      protocol: s.optional(s.lazy(() => protocolSchema)),
      maxAlbCount: s.optional(s.int()),
      httpDesync: s.optional(s.lazy(() => httpDesyncSchema)),
      testTrafficRules: s.optional(s.lazy(() => gatewayAlbTestTrafficRulesSchema)),
      _keysMap: {
        webAclArn: "webACLArn",
      },
    },
    { additionalProperties: s.json() },
  );
