import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayRouteLoadBalancerSecurityGroupSchema,
  type GatewayRouteLoadBalancerSecurityGroup,
} from "./gateway-route-load-balancer-security-group.js";

export type GatewayRouteAlbResources = {
  /** The Amazon Resource Name (ARN) of the Amazon Web Services Certificate Manager certificate. */
  acmCertificateArn?: string;
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn?: string;
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn?: string;
  /** The Amazon Resource Name (ARN) of the listener rule for production traffic. */
  listenerRuleArn?: string;
  /**
   * The Amazon Resource Names (ARNs) of the listener rules for test traffic. There is one rule
   * except when a test header configuration is being changed to another.
   */
  testListenerRuleArns?: string[];
  /** The security groups attached to the load balancer. */
  loadBalancerSecurityGroups?: GatewayRouteLoadBalancerSecurityGroup[];
  /**
   * The Amazon Resource Name (ARN) of the service security group in which the gateway manages the
   * ingress rule for this route.
   */
  serviceSecurityGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayRouteAlbResourcesSchema: Schema<GatewayRouteAlbResources> =
  s.object<GatewayRouteAlbResources>(
    {
      acmCertificateArn: s.optional(s.string()),
      loadBalancerArn: s.optional(s.string()),
      listenerArn: s.optional(s.string()),
      listenerRuleArn: s.optional(s.string()),
      testListenerRuleArns: s.optional(s.array(s.string())),
      loadBalancerSecurityGroups: s.optional(
        s.array(s.lazy(() => gatewayRouteLoadBalancerSecurityGroupSchema)),
      ),
      serviceSecurityGroupArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
