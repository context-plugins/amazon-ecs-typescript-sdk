import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ElbGatewayResources = {
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn?: string;
  /** The Amazon Resource Name (ARN) of the listener on the load balancer. */
  listenerArn?: string;
  /** The ID of the security group attached to the load balancer. */
  securityGroup?: string;
  /**
   * The Amazon Resource Names (ARNs) of the gateway routes that use this load balancer for ingress.
   */
  gatewayRouteArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elbGatewayResourcesSchema: Schema<ElbGatewayResources> = s.object<ElbGatewayResources>(
  {
    loadBalancerArn: s.optional(s.string()),
    listenerArn: s.optional(s.string()),
    securityGroup: s.optional(s.string()),
    gatewayRouteArns: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
