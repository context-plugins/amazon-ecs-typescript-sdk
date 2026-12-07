import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusManagedLoadBalancerSchema,
  type StatusManagedLoadBalancer,
} from "./status-managed-load-balancer.js";

export type ManagedLoadBalancer = {
  /** The Amazon Resource Name (ARN) of the load balancer. */
  arn?: string;
  /** The status of the load balancer. */
  status: StatusManagedLoadBalancer;
  /** Information about why the load balancer is in the current status. */
  statusReason?: string;
  /** The Unix timestamp for when this load balancer was most recently updated. */
  updatedAt: Date;
  /**
   * The scheme of the load balancer. By default, the scheme of the load balancer is
   * internet-facing.
   */
  scheme: string;
  /** The IDs of the subnets associated with the load balancer. */
  subnetIds?: string[];
  /** The IDs of the security groups associated with the load balancer. */
  securityGroupIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedLoadBalancerSchema: Schema<ManagedLoadBalancer> = s.object<ManagedLoadBalancer>(
  {
    arn: s.optional(s.string()),
    status: statusManagedLoadBalancerSchema,
    statusReason: s.optional(s.string()),
    updatedAt: s.dateTime(),
    scheme: s.string(),
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
