import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessTypeAmazonEc2ContainerServiceExpressGatewayServiceApiSchema,
  type AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi,
} from "./access-type-amazon-ec2-container-service-express-gateway-service-api.js";
import { managedCertificateSchema, type ManagedCertificate } from "./managed-certificate.js";
import { managedListenerRuleSchema, type ManagedListenerRule } from "./managed-listener-rule.js";
import { managedListenerSchema, type ManagedListener } from "./managed-listener.js";
import { managedLoadBalancerSchema, type ManagedLoadBalancer } from "./managed-load-balancer.js";
import { managedSecurityGroupSchema, type ManagedSecurityGroup } from "./managed-security-group.js";
import { managedTargetGroupSchema, type ManagedTargetGroup } from "./managed-target-group.js";

export type ManagedIngressPath = {
  /** The type of access to the endpoint for the Express service. */
  accessType: AccessTypeAmazonEc2ContainerServiceExpressGatewayServiceApi;
  /** The endpoint for access to the Express service. */
  endpoint: string;
  loadBalancer?: ManagedLoadBalancer;
  /** The security groups associated with the Application Load Balancer. */
  loadBalancerSecurityGroups?: ManagedSecurityGroup[];
  certificate?: ManagedCertificate;
  listener?: ManagedListener;
  rule?: ManagedListenerRule;
  /** The target groups associated with the Application Load Balancer. */
  targetGroups?: ManagedTargetGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedIngressPathSchema: Schema<ManagedIngressPath> = s.object<ManagedIngressPath>(
  {
    accessType: accessTypeAmazonEc2ContainerServiceExpressGatewayServiceApiSchema,
    endpoint: s.string(),
    loadBalancer: s.optional(s.lazy(() => managedLoadBalancerSchema)),
    loadBalancerSecurityGroups: s.optional(s.array(s.lazy(() => managedSecurityGroupSchema))),
    certificate: s.optional(s.lazy(() => managedCertificateSchema)),
    listener: s.optional(s.lazy(() => managedListenerSchema)),
    rule: s.optional(s.lazy(() => managedListenerRuleSchema)),
    targetGroups: s.optional(s.array(s.lazy(() => managedTargetGroupSchema))),
  },
  { additionalProperties: s.json() },
);
