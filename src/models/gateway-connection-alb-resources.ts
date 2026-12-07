import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewayConnectionAlbResources = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Certificate Manager certificate that
   * is attached to the load balancer listener.
   */
  acmCertificateArn?: string;
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn?: string;
  /**
   * The Amazon Resource Names (ARNs) of the security groups that the gateway attaches to the load
   * balancer.
   */
  loadBalancerSecurityGroupArns?: string[];
  /** The Amazon Resource Name (ARN) of the listener on the load balancer. */
  listenerArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the listener rule that routes production traffic to the
   * service.
   */
  listenerRuleArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the listener rule that routes test traffic to the service
   * during progressive deployments.
   */
  testListenerRuleArn?: string;
  /** The Amazon Resource Name (ARN) of the target group that receives production traffic. */
  targetGroupArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the alternate target group that the gateway uses during
   * progressive deployments.
   */
  alternateTargetGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayConnectionAlbResourcesSchema: Schema<GatewayConnectionAlbResources> =
  s.object<GatewayConnectionAlbResources>(
    {
      acmCertificateArn: s.optional(s.string()),
      loadBalancerArn: s.optional(s.string()),
      loadBalancerSecurityGroupArns: s.optional(s.array(s.string())),
      listenerArn: s.optional(s.string()),
      listenerRuleArn: s.optional(s.string()),
      testListenerRuleArn: s.optional(s.string()),
      targetGroupArn: s.optional(s.string()),
      alternateTargetGroupArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
