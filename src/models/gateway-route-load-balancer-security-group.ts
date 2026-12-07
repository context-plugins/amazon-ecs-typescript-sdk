import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewayRouteLoadBalancerSecurityGroup = {
  /** The Amazon Resource Name (ARN) of the security group. */
  arn?: string;
  /** The Amazon Resource Names (ARNs) of the security group rules. */
  ruleArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayRouteLoadBalancerSecurityGroupSchema: Schema<GatewayRouteLoadBalancerSecurityGroup> =
  s.object<GatewayRouteLoadBalancerSecurityGroup>(
    {
      arn: s.optional(s.string()),
      ruleArns: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
